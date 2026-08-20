import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://baeum-bokwon-ai.vercel.app",
      lastModified: new Date("2026-08-20"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
