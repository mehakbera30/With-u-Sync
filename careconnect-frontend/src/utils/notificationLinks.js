// A notification carries a link such as "/patient/appointments". This makes sure
// the link opens the portal of the person who is clicking it, so a doctor is never
// sent to a patient page (or the other way round).
const PORTALS = {
  patient: { prefix: "/patient", pages: ["appointments", "reports", "prescriptions", "calendar", "settings"] },
  doctor: { prefix: "/doctor", pages: ["appointments", "reports", "patients", "settings"] },
  admin: { prefix: "/admin", pages: ["appointments", "reports", "doctors", "patients", "settings"] },
};

export const resolveNotificationLink = (link, role) => {
  if (!link) return null;

  const portal = PORTALS[role];
  if (!portal) return link;

  if (link === portal.prefix || link.startsWith(`${portal.prefix}/`)) return link;

  // The link belongs to another portal: use the same page in this user's portal
  const page = link.split("/")[2];

  return portal.pages.includes(page)
    ? `${portal.prefix}/${page}`
    : `${portal.prefix}/dashboard`;
};
