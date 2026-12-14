import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { MotionEffects } from "@/components/site/MotionEffects";
import { RevealObserver } from "@/components/site/RevealObserver";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { club, siteUrl } from "@/content/club";
import { defaultDescription, organisationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

/*
 * One family throughout: Archivo (SIL Open Font Licence, self-hosted by
 * next/font). Its width axis gives condensed campaign headlines and a
 * normal-width reading face from the same file.
 */
const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${club.name} | Rugby club in Carrington, Manchester`, template: `%s | ${club.name}` },
  description: defaultDescription,
  applicationName: club.name,
  icons: {
    icon: [{ url: "/brand/favicon-48.png", sizes: "48x48", type: "image/png" }, { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: "/brand/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  formatDetection: { telephone: false },
  /* Search Console / Bing ownership via HTML tag (no DNS change). Set the
     tokens as Vercel environment variables; see docs/MAINTENANCE.md. */
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#120c0d",
  width: "device-width",
  initialScale: 1,
};

/*
 * Motion is opt-in and static-first. This head script adds the "motion" class
 * before first paint unless reduced motion is requested; RevealObserver then
 * reveals [data-reveal] elements as they scroll in. If it has not started
 * within four seconds the class is removed, so nothing can stay hidden.
 * A visitor who paused animation (MotionToggle) gets the "paused" class too.
 */
const motionHead = `(function(){try{if(/[?&]review/.test(location.search))document.documentElement.classList.add('review');if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){document.documentElement.classList.add('motion');try{if(localStorage.getItem('carrington:motion')==='paused')document.documentElement.classList.add('paused')}catch(e){}setTimeout(function(){if(!window.__reveal)document.documentElement.classList.remove('motion')},4000)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionHead }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-[90] rounded-full bg-gold px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={organisationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <RevealObserver />
        <MotionEffects />
      </body>
    </html>
  );
}
