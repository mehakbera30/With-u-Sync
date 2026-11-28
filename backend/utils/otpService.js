const crypto = require("crypto");
const Otp = require("../models/Otp");
const sendSms = require("./sendSms");

const OTP_TTL_MS = 5 * 60 * 1000;
const RESEND_COOLDOWN_MS = 30 * 1000;
const MAX_ATTEMPTS = 5;

const hashCode = (phone, purpose, code) =>
  crypto
    .createHmac("sha256", process.env.JWT_SECRET)
    .update(`${purpose}:${phone}:${code}`)
    .digest("hex");

const generateCode = () =>
  String(crypto.randomInt(0, 1000000)).padStart(6, "0");

// Creates and sends a new OTP. Returns { ok, status, message, demoCode }.
const issueOtp = async (phone, purpose) => {
  const now = Date.now();

  const existing = await Otp.findOne({ phone, purpose });

  if (existing && now - existing.lastSentAt.getTime() < RESEND_COOLDOWN_MS) {
    const wait = Math.ceil(
      (RESEND_COOLDOWN_MS - (now - existing.lastSentAt.getTime())) / 1000
    );

    return {
      ok: false,
      status: 429,
      message: `Please wait ${wait} seconds before requesting another OTP`,
    };
  }

  const code = generateCode();

  await Otp.findOneAndUpdate(
    { phone, purpose },
    {
      codeHash: hashCode(phone, purpose, code),
      expiresAt: new Date(now + OTP_TTL_MS),
      attempts: 0,
      lastSentAt: new Date(now),
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  let delivery;

  try {
    delivery = await sendSms(
      phone,
      `Your WithUSync verification code is ${code}. It is valid for 5 minutes. Do not share it with anyone.`
    );
  } catch (error) {
    console.error("SMS send failed:", error.message);
    await Otp.deleteOne({ phone, purpose });

    return {
      ok: false,
      status: 502,
      message: "Could not send the OTP right now. Please try again shortly.",
    };
  }

  // Demo mode: no SMS provider is configured, so the code is returned to the
  // browser so the flow can be shown. Never enabled when a real provider is used.
  const demoCode =
    delivery.demo && process.env.OTP_DEMO_MODE === "true" ? code : undefined;

  return { ok: true, demoCode };
};

// Checks a code. Each wrong attempt is counted atomically, and an OTP stops
// working after MAX_ATTEMPTS wrong guesses.
const verifyOtp = async (phone, purpose, code) => {
  const record = await Otp.findOneAndUpdate(
    {
      phone,
      purpose,
      expiresAt: { $gt: new Date() },
      attempts: { $lt: MAX_ATTEMPTS },
    },
    { $inc: { attempts: 1 } },
    { new: true }
  );

  if (!record) {
    const stale = await Otp.findOne({ phone, purpose });

    if (stale && stale.expiresAt.getTime() > Date.now()) {
      return {
        ok: false,
        message: "Too many wrong attempts. Please request a new OTP.",
      };
    }

    return {
      ok: false,
      message: "OTP expired or not requested. Please request a new one.",
    };
  }

  const expected = Buffer.from(record.codeHash, "hex");
  const actual = Buffer.from(
    hashCode(phone, purpose, String(code || "").trim()),
    "hex"
  );

  const match =
    expected.length === actual.length && crypto.timingSafeEqual(expected, actual);

  if (!match) {
    const left = Math.max(0, MAX_ATTEMPTS - record.attempts);

    return {
      ok: false,
      message:
        left > 0
          ? `Incorrect OTP. ${left} attempt${left === 1 ? "" : "s"} left.`
          : "Too many wrong attempts. Please request a new OTP.",
    };
  }

  await Otp.deleteOne({ _id: record._id });

  return { ok: true };
};

module.exports = {
  issueOtp,
  verifyOtp,
  OTP_TTL_MS,
  RESEND_COOLDOWN_MS,
  MAX_ATTEMPTS,
};
