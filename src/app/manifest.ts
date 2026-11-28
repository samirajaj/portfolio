import type { MetadataRoute } from "next";

import { brandAssets } from "@/lib/assets";
import { portfolio } from "@/lib/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: portfolio.seo.en.title,
    short_name: portfolio.profile.name.en,
    description: portfolio.seo.en.description,
    lang: "en",
    start_url: "/en",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#d99a5e",
    icons: [
      {
        src: brandAssets.icon192,
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: brandAssets.icon512,
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
