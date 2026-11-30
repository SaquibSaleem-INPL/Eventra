import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CONFIG.url,
      lastModified: "2026-11-30",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
