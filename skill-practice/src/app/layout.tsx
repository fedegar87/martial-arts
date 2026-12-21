import { ServiceWorkerRegister } from "@/components/pwa/ServiceWorkerRegister";
import { brand, localizedBrand } from "@/lib/brand";
import { APP_TIME_ZONE } from "@/lib/date";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import "./globals.css";

const displayFont = localFont({
  src: "./fonts/cormorant-garamond.woff2",
  variable: "--font-display",
  weight: "400 700",
  adjustFontFallback: "Times New Roman",
});

const bodyFont = localFont({
  src: [
    { path: "./fonts/spectral-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/spectral-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/spectral-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/spectral-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/spectral-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/spectral-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/spectral-600-italic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/spectral-700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-body",
  adjustFontFallback: "Times New Roman",
  // Il preload di next/font si applica a tutti gli otto file della famiglia.
  preload: false,
});

const labelFont = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  variable: "--font-label",
  weight: "500 700",
});

const monoFont = localFont({
  src: [
    { path: "./fonts/space-mono-400.woff2", weight: "400" },
    { path: "./fonts/space-mono-700.woff2", weight: "700" },
  ],
  variable: "--font-space-mono",
  preload: false,
});

// Sottoinsieme per 豐泰 (brand), 丙午 e 學而不厭 (landing legacy).
const serifTcFont = localFont({
  src: "./fonts/noto-serif-tc-han.woff2",
  variable: "--font-serif-tc",
  weight: "500 700",
  adjustFontFallback: false,
  fallback: ["serif"],
  preload: false,
});

const appName = brand.appName;
const appDescription = brand.description;

function normalizeSiteUrl(url: string | undefined) {
  if (!url) return undefined;
  const candidate =
    url.startsWith("http://") || url.startsWith("https://")
      ? url
      : `https://${url}`;
  // Una env URL malformata (es. NEXT_PUBLIC_SITE_URL con valore errato) faceva
  // crashare il build su new URL(): scartala e passa alla successiva.
  try {
    return new URL(candidate).toString();
  } catch {
    return undefined;
  }
}

const siteUrl =
  normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
  normalizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  normalizeSiteUrl(process.env.VERCEL_URL) ??
  "http://localhost:3000";

const baseMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: appName,
  title: {
    default: appName,
    template: `%s | ${appName}`,
  },
  description: appDescription,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: appName,
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "/",
    siteName: appName,
    title: appName,
    description: appDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${appName} - ${appDescription}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: appName,
    description: appDescription,
    images: ["/og-image.png"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const text = localizedBrand(locale);
  return {
    ...baseMetadata,
    description: text.description,
    openGraph: {
      ...baseMetadata.openGraph,
      locale: locale === "fr" ? "fr_BE" : "it_IT",
      description: text.description,
    },
    twitter: { ...baseMetadata.twitter, description: text.description },
  };
}

export const viewport = {
  themeColor: brand.themeColor,
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [locale, messages] = await Promise.all([getLocale(), getMessages()]);
  return (
    <html
      lang={locale}
      className={`dark ${displayFont.variable} ${bodyFont.variable} ${labelFont.variable} ${monoFont.variable} ${serifTcFont.variable} h-full antialiased`}
    >
      <body className="bg-background text-foreground min-h-full flex flex-col">
        <ServiceWorkerRegister />
        <div className="grain-overlay" aria-hidden="true" />
        <NextIntlClientProvider
          locale={locale}
          messages={{ ui: messages.ui }}
          timeZone={APP_TIME_ZONE}
        >
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
