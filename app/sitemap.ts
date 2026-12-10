import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/landing/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-02T00:00:00.000Z");
  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
