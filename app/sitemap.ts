import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/club";
import { seasonData } from "@/content/fixtures";
import { articles } from "@/content/news";
import { liveRoutes } from "@/content/routes";
import { publishable } from "@/lib/verification";

/**
 * Generated from content/routes.ts (draft pages are excluded in production)
 * and the published news articles. <lastmod> is the date each page's content
 * last changed; the fixtures page uses the date the league data was checked.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastChecked = seasonData.log.at(-1)?.date ?? seasonData.checked;
  return [
    ...liveRoutes.map((r) => ({
      url: `${siteUrl}${r.path === "/" ? "" : r.path}`,
      lastModified: r.path === "/fixtures" || r.path === "/" ? [r.updated, lastChecked].filter(Boolean).sort().at(-1) : r.updated,
    })),
    ...publishable(articles).map((a) => ({ url: `${siteUrl}/news/${a.slug}`, lastModified: a.date })),
  ];
}
