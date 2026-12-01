import type { NextConfig } from "next";
import { getContactDelivery, getDirectContacts } from "./src/lib/contact-config";

function assertContactChannelInProduction() {
  if (process.env.VERCEL_ENV !== "production") return;

  const { whatsappNumber, contactEmail } = getDirectContacts();
  const formEnabled = getContactDelivery() !== null;
  // Un valore impostato ma non valido sparirebbe in silenzio dalla pagina.
  const invalid = [
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() && !whatsappNumber &&
      "NEXT_PUBLIC_WHATSAPP_NUMBER (formato +39 340 1234567)",
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() && !contactEmail &&
      "NEXT_PUBLIC_CONTACT_EMAIL",
    process.env.RESEND_API_KEY?.trim() && !formEnabled &&
      "CONTACT_TO_EMAIL o CONTACT_FROM_EMAIL del modulo",
  ].filter(Boolean);
  if (invalid.length > 0) {
    throw new Error(`Valori non validi per la landing: ${invalid.join("; ")}.`);
  }
  if (!whatsappNumber && !contactEmail && !formEnabled) {
    throw new Error(
      "Configura almeno un canale valido per la landing: WhatsApp, email o modulo Resend (vedi README).",
    );
  }
}

assertContactChannelInProduction();

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  experimental: {
    turbopackFileSystemCacheForBuild: false,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
