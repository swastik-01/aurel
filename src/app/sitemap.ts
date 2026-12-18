import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aurel-concept.example";
  return [
    { url: `${baseUrl}/`, changeFrequency: "monthly", priority: 1.0 },
    { url: `${baseUrl}/engineering`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/gallery`, changeFrequency: "monthly", priority: 0.85 },
  ];
}
