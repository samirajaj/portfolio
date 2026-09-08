import type { MetadataRoute } from "next";

import { brandAssets } from "@/lib/assets";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Samir Ajaj — Full-Stack Web Developer",
    short_name: "Samir Ajaj",
    description:
      "Portfolio of Samir Ajaj, a full-stack web developer building modern web products with Next.js, React, and ASP.NET Core.",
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
