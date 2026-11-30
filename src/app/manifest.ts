import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.fullTitle,
    short_name: SITE_CONFIG.shortName,
    description: SITE_CONFIG.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#f5f7fc",
    theme_color: "#081347",
    icons: [
      {
        src: "/icon",
        sizes: "48x48",
        type: "image/png",
      },
    ],
  };
}
