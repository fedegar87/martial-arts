import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { allowIndexing } from "@/lib/privacy";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing) return [];
  const lastModified = new Date();
  return [
    {
      url: `${siteConfig.siteUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
