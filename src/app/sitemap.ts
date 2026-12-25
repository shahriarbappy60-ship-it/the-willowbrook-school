import type { MetadataRoute } from "next";
import { CLASS_PROGRAMS, NEWS_ARTICLES } from "@/data/school";

export const dynamic = "force-static";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/philosophy",
    "/leadership",
    "/faculty",
    "/academics",
    "/admissions",
    "/admissions/apply",
    "/admissions/status",
    "/campus-life",
    "/facilities",
    "/activities",
    "/news",
    "/events",
    "/gallery",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${BASE}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const classRoutes = CLASS_PROGRAMS.map((c) => ({
    url: `${BASE}/academics/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const newsRoutes = NEWS_ARTICLES.map((a) => ({
    url: `${BASE}/news/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...classRoutes, ...newsRoutes];
}
