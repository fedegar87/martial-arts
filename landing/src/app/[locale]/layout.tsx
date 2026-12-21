import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/lib/site-config";
import { allowIndexing } from "@/lib/privacy";
import { locales } from "@/i18n/locales";
import { pageLanguage, type LocaleParams } from "@/i18n/page";
import "../globals.css";

// Precaricati solo i due font del primo schermo; le etichette arrivano dopo.
const displayFont = localFont({
  src: "../fonts/cormorant-garamond-600.woff2",
  variable: "--font-display",
  weight: "600",
  adjustFontFallback: "Times New Roman",
});

const bodyFont = localFont({
  src: "../fonts/spectral-400.woff2",
  variable: "--font-body",
  weight: "400",
  adjustFontFallback: "Times New Roman",
});

const labelFont = localFont({
  src: "../fonts/plus-jakarta-sans.woff2",
  variable: "--font-label",
  weight: "500 600",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteConfig.name,
  robots: {
    index: allowIndexing,
    follow: true,
    googleBot: {
      index: allowIndexing,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0908",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export default async function RootLayout({
  children, params,
}: Readonly<LocaleParams & {
  children: React.ReactNode;
}>) {
  const { locale, messages } = await pageLanguage(params);
  return (
    <html
      lang={locale}
      className={`dark ${displayFont.variable} ${bodyFont.variable} ${labelFont.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          {messages.nav.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
