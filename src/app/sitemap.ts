import type { MetadataRoute } from "next";
import { seoLandingPages } from "@/data/seo-pages";
import { categories, checklists, tools } from "@/data/tools";
import { absoluteUrl } from "@/lib/site";

const staticRoutes = [
  { path: "/", priority: 1 },
  { path: "/tools", priority: 0.86 },
  { path: "/about", priority: 0.5 },
  { path: "/contact", priority: 0.5 },
  { path: "/privacy", priority: 0.5 },
  { path: "/terms", priority: 0.5 },
  { path: "/editorial-standards", priority: 0.5 },
  { path: "/advertising", priority: 0.45 },
  ...categories.map((category) => ({ path: category.path, priority: 0.76 })),
  ...tools.map((tool) => ({ path: tool.path, priority: tool.sitemapPriority })),
  ...seoLandingPages.map((page) => ({ path: page.path, priority: page.sitemapPriority })),
  ...checklists.map((guide) => ({ path: `/guides/${guide.id}`, priority: guide.sitemapPriority })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return staticRoutes.map((route) => ({
    changeFrequency: "weekly",
    lastModified: now,
    priority: route.priority,
    url: absoluteUrl(route.path),
  }));
}
