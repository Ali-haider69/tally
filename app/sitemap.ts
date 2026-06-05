import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { liveTools, SALARY_AMOUNTS, salarySlug } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    { path: "/", priority: 1, freq: "weekly" as const },
    ...liveTools().map((t) => ({
      path: t.slug,
      priority: 0.9,
      freq: "monthly" as const,
    })),
  ];

  const salaryRoutes = SALARY_AMOUNTS.map((amount) => ({
    path: salarySlug(amount),
    priority: 0.7,
    freq: "monthly" as const,
  }));

  return [...staticRoutes, ...salaryRoutes].map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
