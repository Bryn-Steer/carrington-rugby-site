import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/club";

/**
 * Production is open to crawlers. Vercel preview and development builds ask
 * crawlers to stay away (they also send X-Robots-Tag: noindex, see
 * next.config.ts). Neither is access control: previews are protected by
 * Vercel's deployment protection, not by this file.
 */
export default function robots(): MetadataRoute.Robots {
  const production = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production";
  return production
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
