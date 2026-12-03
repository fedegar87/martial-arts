import type { MetadataRoute } from "next";
import { locales } from "@/i18n/locales";
import { alternateLanguages } from "@/i18n/page";
import { siteConfig } from "@/lib/site-config";
import { allowIndexing } from "@/lib/privacy";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing) return [];
  const lastModified = new Date();
  return locales.flatMap(locale => ["", "/privacy"].map(path => ({
    url: `${siteConfig.siteUrl}/${locale}${path}`,
    alternates: { languages: alternateLanguages(path) },
    lastModified,
    changeFrequency: path ? "yearly" as const : "weekly" as const,
    priority: path ? 0.3 : 1,
  })));
}
