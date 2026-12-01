import { isValidEmail } from "./contact-config";
import { siteConfig } from "./site-config";

const rightsEmail = process.env.PRIVACY_CONTACT_EMAIL?.trim() || siteConfig.contactEmail;

export const privacy = {
  controller: process.env.PRIVACY_CONTROLLER?.trim() || "",
  rightsEmail: isValidEmail(rightsEmail) ? rightsEmail : "",
  legalBasis: process.env.PRIVACY_LEGAL_BASIS?.trim() || "",
  retention: process.env.PRIVACY_RETENTION?.trim() || "",
};

// Il piano D18 prevede un'informativa completa prima dell'indicizzazione.
export const allowIndexing =
  process.env.VERCEL_ENV !== "preview" &&
  Boolean(privacy.controller && privacy.rightsEmail && privacy.legalBasis && privacy.retention);
