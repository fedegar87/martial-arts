import { getDirectContacts } from "./contact-config";

export { isValidEmail } from "./contact-config";

function normalizeUrl(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const withProtocol =
    trimmed.startsWith("http://") || trimmed.startsWith("https://")
      ? trimmed
      : `https://${trimmed}`;
  try {
    return new URL(withProtocol).toString().replace(/\/$/, "");
  } catch {
    return undefined;
  }
}

const resolvedSiteUrl =
  normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
  normalizeUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  normalizeUrl(process.env.VERCEL_URL) ??
  "http://localhost:3000";

export const siteConfig = {
  name: "Skill Practice",
  siteUrl: resolvedSiteUrl,
  ...getDirectContacts(),
  founderName: process.env.NEXT_PUBLIC_FOUNDER_NAME?.trim() ?? "",
} as const;

export function buildWhatsAppHref(message: string): string | null {
  if (!siteConfig.whatsappNumber) return null;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoHref(subject: string, body: string): string | null {
  if (!siteConfig.contactEmail) return null;
  return `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
