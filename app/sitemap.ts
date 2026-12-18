import type { MetadataRoute } from "next";
import { getAllTopics } from "@/lib/content";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl().toString().replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/learn`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/day`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/rapid`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/search`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const topics = getAllTopics().map((topic) => ({
    url: `${base}/learn/${topic.sectionSlug}/${topic.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...topics];
}