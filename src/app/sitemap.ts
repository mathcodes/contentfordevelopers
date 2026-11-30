import type { MetadataRoute } from "next";
import { LeetCodeSolutions } from "@/data/solutionLC";
import { getArticles } from "@/lib/aiNews";
import { SITE_URL, staticRoutes } from "@/lib/site";

// Placeholder pages are noindex, so they stay out of the sitemap.
const PLACEHOLDERS = new Set(["/OnlineTools", "/codewars", "/hackerrank", "/notes"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles();
  return [
    ...staticRoutes
      .filter((route) => !PLACEHOLDERS.has(route))
      .map((route) => ({
        url: `${SITE_URL}${route === "/" ? "" : route}`,
        lastModified: route === "/ainews" && articles[0] ? articles[0].date : undefined,
        changeFrequency: route === "/ainews" ? ("weekly" as const) : ("monthly" as const),
        priority: route === "/" ? 1 : 0.7,
      })),
    ...LeetCodeSolutions.map((s) => ({ url: `${SITE_URL}/leetcode/${s.id}`, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...articles.map((a) => ({ url: `${SITE_URL}/ainews/${a.slug}`, lastModified: a.date, priority: 0.6 })),
  ];
}
