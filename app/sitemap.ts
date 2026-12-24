import type { MetadataRoute } from "next";
import { SITE, NOTICES, POSTS, DEPARTMENTS, EVENTS } from "@/lib/site";

const BASE = SITE.baseUrl;

/* Public static routes only — /login and /staff-portal are noindex
   and intentionally excluded. */
const STATIC_ROUTES: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "daily" },
  { path: "/notices", priority: 0.9, changeFrequency: "daily" },
  { path: "/admission", priority: 0.9, changeFrequency: "weekly" },
  { path: "/admission/apply", priority: 0.8, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about/principal", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about/mission-vision", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about/governing-body", priority: 0.7, changeFrequency: "monthly" },
  { path: "/academic/programs", priority: 0.8, changeFrequency: "monthly" },
  { path: "/academic/class-routine", priority: 0.7, changeFrequency: "weekly" },
  { path: "/academic/exam-routine", priority: 0.7, changeFrequency: "weekly" },
  { path: "/academic/syllabus", priority: 0.7, changeFrequency: "monthly" },
  { path: "/academic/results", priority: 0.8, changeFrequency: "weekly" },
  { path: "/academic/calendar", priority: 0.7, changeFrequency: "monthly" },
  { path: "/departments", priority: 0.8, changeFrequency: "monthly" },
  { path: "/teachers", priority: 0.7, changeFrequency: "monthly" },
  { path: "/library", priority: 0.6, changeFrequency: "monthly" },
  { path: "/clubs", priority: 0.6, changeFrequency: "monthly" },
  { path: "/gallery", priority: 0.6, changeFrequency: "monthly" },
  { path: "/downloads", priority: 0.7, changeFrequency: "weekly" },
  { path: "/alumni", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/events", priority: 0.7, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/developer", priority: 0.4, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...STATIC_ROUTES.map((r) => ({
      url: `${BASE}${r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...NOTICES.map((n) => ({ url: `${BASE}/notices/${n.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...POSTS.map((p) => ({ url: `${BASE}/blog/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...DEPARTMENTS.map((d) => ({ url: `${BASE}/departments/${d.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${BASE}/departments/hsc`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
    ...EVENTS.map((e) => ({ url: `${BASE}/events/${e.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
