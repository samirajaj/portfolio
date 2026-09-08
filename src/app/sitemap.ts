import type { MetadataRoute } from "next";

import { brandAssets } from "@/lib/assets";

const siteUrl = "https://www.samirajaj.me";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    en: `${siteUrl}/en`,
    ar: `${siteUrl}/ar`,
  };

  return (["en", "ar"] as const).map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: new Date("2026-09-08"),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
    images: [
      `${siteUrl}${brandAssets.openGraph}`,
      `${siteUrl}${brandAssets.avatar}`,
    ],
  }));
}
