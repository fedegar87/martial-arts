import { isValidEmail, siteConfig } from "./site-config";

export type ContactDelivery = {
  apiKey: string;
  to: string;
  from: string;
};

export function getContactDelivery(): ContactDelivery | null {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const to =
    process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.contactEmail;
  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Skill Practice <onboarding@resend.dev>";

  if (!apiKey || !isValidEmail(to)) return null;
  return { apiKey, to, from };
}

export function hasDirectContactChannel(): boolean {
  return Boolean(siteConfig.whatsappNumber || siteConfig.contactEmail);
}
