import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, locales, type Locale } from "./locales";
import { getMessages, type Messages } from "./messages";
import { siteConfig } from "@/lib/site-config";

export type LocaleParams = { params: Promise<{ locale: string }> };

export async function pageLanguage(params: LocaleParams["params"]) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return { locale, messages: await getMessages(locale) };
}

export function alternateLanguages(path: string) {
  return {
    ...Object.fromEntries(locales.map(locale => [locale, `${siteConfig.siteUrl}/${locale}${path}`])),
    "x-default": `${siteConfig.siteUrl}${path || "/"}`,
  };
}

const ogLocales: Record<Locale, string> = { it: "it_IT", fr: "fr_FR", en: "en_GB", de: "de_DE", es: "es_ES" };

export function pageMetadata(locale: Locale, messages: Messages, path: "" | "/privacy"): Metadata {
  const { title, description } = path ? messages.privacy : messages.meta;
  const url = `/${locale}${path}`;
  const images = [{ url: `/screens/${locale}/social.png`, width: 1200, height: 630, alt: messages.meta.socialAlt }];
  return {
    title, description,
    alternates: { canonical: url, languages: alternateLanguages(path) },
    openGraph: {
      type: "website", locale: ogLocales[locale], alternateLocale: locales.filter(l => l !== locale).map(l => ogLocales[l]),
      siteName: siteConfig.name, url, title, description, images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
