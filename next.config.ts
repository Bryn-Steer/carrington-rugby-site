import type { NextConfig } from "next";

/**
 * Redirects preserve every URL that the original (v1, Create React App) site
 * published, so existing links, bookmarks and search results keep working.
 * See docs/REDIRECTS.md.
 */
const legacyRedirects = [
  { source: "/blog", destination: "/news" },
  { source: "/blog-single", destination: "/news/your-first-rugby-session" },
  { source: "/blog-single2", destination: "/news/no-experience-no-problem" },
  { source: "/blog-single3", destination: "/news/more-than-rugby" },
  { source: "/blog-single4", destination: "/news/from-watching-to-training" },
  { source: "/event", destination: "/fixtures" },
  { source: "/event-details", destination: "/fixtures" },
  { source: "/homev2", destination: "/" },
  { source: "/homeV3", destination: "/" },
  { source: "/homev3", destination: "/" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1440, 1920, 2560, 2880],
    qualities: [70, 75, 80],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return legacyRedirects.map((r) => ({ ...r, permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
