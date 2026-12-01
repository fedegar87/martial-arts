import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { allowIndexing } from "@/lib/privacy";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: allowIndexing ? `${siteConfig.siteUrl}/sitemap.xml` : undefined,
    host: siteConfig.siteUrl,
  };
}
