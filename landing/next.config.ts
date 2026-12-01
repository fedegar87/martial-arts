import type { NextConfig } from "next";

function assertContactChannelInProduction() {
  if (process.env.VERCEL_ENV !== "production") return;

  const whatsappDigits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
    /\D/g,
    "",
  );
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "";
  const hasWhatsApp = whatsappDigits.length >= 8 && whatsappDigits.length <= 15;
  const hasEmail = email.includes("@") && !email.endsWith("tuodominio.it");
  const hasForm = Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      (process.env.CONTACT_TO_EMAIL?.trim() || hasEmail),
  );

  if (!hasWhatsApp && !hasEmail && !hasForm) {
    throw new Error(
      "Landing senza canali di contatto: imposta su Vercel NEXT_PUBLIC_WHATSAPP_NUMBER e/o NEXT_PUBLIC_CONTACT_EMAIL (vedi README).",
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
