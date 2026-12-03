import type { Locale } from "@/i18n/locales";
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

export function privacyDetails(locale: Locale) {
  function paragraph(key: "PRIVACY_LEGAL_BASIS" | "PRIVACY_RETENTION", original: string) {
    if (!original) return null;
    const translation = process.env[`${key}_${locale.toUpperCase()}`]?.trim();
    return locale !== "it" && translation
      ? { lang: locale, text: translation }
      : { lang: "it", text: original };
  }
  return {
    legalBasis: paragraph("PRIVACY_LEGAL_BASIS", privacy.legalBasis),
    retention: paragraph("PRIVACY_RETENTION", privacy.retention),
  };
}
