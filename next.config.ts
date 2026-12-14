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

/**
 * Security headers (see docs/SECURITY.md).
 *
 * Content Security Policy: everything the site loads comes from its own
 * origin. Next.js streams page data in small inline scripts that differ per
 * page, and nonces would force every page to render per request (losing
 * static generation and the CDN cache), so script-src keeps 'unsafe-inline'
 * as the Next.js guide recommends for static sites. There is no user-supplied
 * HTML anywhere on the site, and everything else is locked down:
 * no plugins, no framing, no third-party origins, no foreign form targets.
 *
 * Preview deployments additionally allow Vercel's comments toolbar. Any host
 * other than www.carringtonrugby.com is asked not to be indexed. HSTS is left to Vercel's default
 * (max-age=63072000, no includeSubDomains or preload: see docs/SECURITY.md).
 */
const vercelEnv = process.env.VERCEL_ENV;
const isPreview = vercelEnv === "preview";
const isDevServer = process.env.NODE_ENV === "development";
const toolbar = isPreview ? " https://vercel.live https://*.vercel.app" : "";
const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ? ` ${new URL(process.env.NEXT_PUBLIC_FORM_ENDPOINT).origin}` : "";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevServer ? " 'unsafe-eval'" : ""}${toolbar}`,
  `style-src 'self' 'unsafe-inline'${toolbar}`,
  `img-src 'self' data: blob:${toolbar}`,
  `font-src 'self'${toolbar}`,
  `connect-src 'self'${formEndpoint}${isPreview ? " https://vercel.live wss://ws-us3.pusher.com" : ""}${isDevServer ? " ws:" : ""}`,
  `frame-src ${isPreview ? "https://vercel.live" : "'none'"}`,
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // Vercel serves HTTPS only; a local `next start` over plain HTTP would break with it.
  ...(vercelEnv ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "accelerometer=(), autoplay=(), camera=(), display-capture=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), publickey-credentials-get=(), serial=(), usb=(), browsing-topics=()",
  },
];

/** The only host search engines should index. Every other host (the
 * *.vercel.app aliases, previews, local servers) is sent noindex. */
const canonicalHost = "www.carringtonrugby.com";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // CI audits use WebP only: AVIF encoding is slow on a cold local server
    // and the audit isn't judging image formats. Production keeps AVIF.
    formats: process.env.AUDIT_FAST_IMAGES === "1" ? ["image/webp"] : ["image/avif", "image/webp"],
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
      { source: "/(.*)", headers: securityHeaders },
      { source: "/(.*)", missing: [{ type: "host", value: canonicalHost }], headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
