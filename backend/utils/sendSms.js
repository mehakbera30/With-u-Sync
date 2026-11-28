// Sends a text message. The provider is chosen with SMS_PROVIDER:
//
//   twilio   -> real SMS through Twilio (needs TWILIO_* variables)
//   console  -> nothing is sent; the message is printed in the server log.
//               Used for local development and demos.
//
// `phone` is the 10-digit local number; DEFAULT_COUNTRY_CODE (default +91) is added.
const sendSms = async (phone, body) => {
  const provider = String(process.env.SMS_PROVIDER || "console").toLowerCase();
  const to = `${process.env.DEFAULT_COUNTRY_CODE || "+91"}${phone}`;

  if (provider === "twilio") {
    const {
      TWILIO_ACCOUNT_SID: sid,
      TWILIO_AUTH_TOKEN: token,
      TWILIO_FROM: from,
      TWILIO_MESSAGING_SERVICE_SID: messagingServiceSid,
    } = process.env;

    if (!sid || !token || (!from && !messagingServiceSid)) {
      throw new Error("Twilio is not fully configured");
    }

    const params = new URLSearchParams({ To: to, Body: body });

    if (messagingServiceSid) {
      params.set("MessagingServiceSid", messagingServiceSid);
    } else {
      params.set("From", from);
    }

    const response = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString("base64")}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params,
      }
    );

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.message || `Twilio request failed (${response.status})`);
    }

    return { delivered: true, demo: false };
  }

  console.log(`[SMS:console] To ${to}: ${body}`);
  return { delivered: false, demo: true };
};

module.exports = sendSms;
