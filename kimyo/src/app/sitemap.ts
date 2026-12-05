import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { grades } from "@/data/grades";
import { siteUrl } from "@/lib/supabase/env";

const staticPaths = [
  "",
  "/about",
  "/contact",
  "/library",
  "/grades",
  "/lessons",
  "/tests",
  "/dictionary",
  "/search",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      pages.push({
        url: `${siteUrl}/${locale}${path}`,
        lastModified: now,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.7,
      });
    }
    for (const grade of grades) {
      pages.push({
        url: `${siteUrl}/${locale}/grades/${grade.grade}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return pages;
}
