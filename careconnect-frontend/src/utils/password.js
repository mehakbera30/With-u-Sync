// Strong password rules. They match the server (backend/utils/passwordPolicy.js).
export const PASSWORD_RULES = [
  {
    id: "length",
    label: "At least 8 characters",
    error: "Password must be at least 8 characters long.",
    test: (p) => p.length >= 8,
  },
  {
    id: "lower",
    label: "A lowercase letter (a-z)",
    error: "Password must include a lowercase letter.",
    test: (p) => /[a-z]/.test(p),
  },
  {
    id: "upper",
    label: "An uppercase letter (A-Z)",
    error: "Password must include an uppercase letter.",
    test: (p) => /[A-Z]/.test(p),
  },
  {
    id: "number",
    label: "A number (0-9)",
    error: "Password must include a number.",
    test: (p) => /\d/.test(p),
  },
  {
    id: "special",
    label: "A special character (! @ # $ % ...)",
    error: "Password must include a special character (for example ! @ # $ %).",
    test: (p) => /[^A-Za-z0-9]/.test(p),
  },
  {
    id: "spaces",
    label: "No spaces",
    error: "Password must not contain spaces.",
    test: (p) => !/\s/.test(p),
  },
];

// Returns an error message, or "" when the password is strong enough
export const getPasswordError = (password = "") => {
  if (!password) return "Password is required.";

  const failed = PASSWORD_RULES.find((rule) => !rule.test(password));

  return failed ? failed.error : "";
};

// Number of rules met (0 to 6)
export const passwordScore = (password = "") =>
  password ? PASSWORD_RULES.filter((rule) => rule.test(password)).length : 0;
