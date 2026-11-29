import type { MetadataRoute } from "next";
import { SITE, NOTICES, POSTS, DEPARTMENTS, EVENTS } from "@/lib/site";

const BASE = SITE.baseUrl;

const STATIC_ROUTES = [
  "",
  "/about",
  "/about/principal",
  "/about/mission-vision",
  "/about/governing-body",
  "/academic/programs",
  "/academic/class-routine",
  "/academic/exam-routine",
  "/academic/syllabus",
  "/academic/results",
  "/academic/calendar",
  "/admission",
  "/admission/apply",
  "/clubs",
  "/teachers",
  "/library",
  "/departments",
  "/gallery",
  "/notices",
  "/downloads",
  "/alumni",
  "/blog",
  "/login",
  "/contact",
  "/events",
  "/staff-portal",
  "/developer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const urls = [
    ...STATIC_ROUTES.map((r) => ({ url: `${BASE}${r || "/"}`, lastModified: now, changeFrequency: "weekly" as const, priority: r === "" ? 1 : 0.8 })),
    ...NOTICES.map((n) => ({ url: `${BASE}/notices/${n.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...POSTS.map((p) => ({ url: `${BASE}/blog/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...DEPARTMENTS.map((d) => ({ url: `${BASE}/departments/${d.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${BASE}/departments/hsc`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
    ...EVENTS.map((e) => ({ url: `${BASE}/events/${e.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
  return urls;
}
