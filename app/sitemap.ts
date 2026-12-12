import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/club";
import { articles } from "@/content/news";
import { publishable } from "@/lib/verification";

const pages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/membership", priority: 0.9, changeFrequency: "monthly" },
  { path: "/training", priority: 0.9, changeFrequency: "monthly" },
  { path: "/fixtures", priority: 0.8, changeFrequency: "weekly" },
  { path: "/teams", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "yearly" },
  { path: "/history", priority: 0.6, changeFrequency: "yearly" },
  { path: "/news", priority: 0.7, changeFrequency: "weekly" },
  { path: "/community", priority: 0.6, changeFrequency: "monthly" },
  { path: "/volunteer", priority: 0.6, changeFrequency: "yearly" },
  { path: "/sponsors", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/accessibility", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p.path}`, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...publishable(articles).map((a) => ({ url: `${siteUrl}/news/${a.slug}`, lastModified: a.date, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
