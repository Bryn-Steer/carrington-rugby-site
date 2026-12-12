import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces, Geist_Mono, Schibsted_Grotesk } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { RevealObserver } from "@/components/site/RevealObserver";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { club, siteUrl } from "@/content/club";
import { defaultDescription, organisationJsonLd } from "@/lib/seo";
import "./globals.css";

/*
 * Type system (all SIL Open Font Licence, self-hosted by next/font):
 *  - Bricolage Grotesque: display, set condensed through its width axis.
 *  - Fraunces italic: the human, heritage voice inside headlines.
 *  - Schibsted Grotesk: body and interface, designed for news publishing.
 *  - Geist Mono: labels, folios and fixture data.
 */
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", axes: ["opsz", "wdth"], display: "swap" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", style: ["italic"], axes: ["opsz"], display: "swap" });
const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", weight: ["400", "500"], display: "swap", preload: false });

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
};

export const viewport: Viewport = {
  themeColor: "#0b1322",
  width: "device-width",
  initialScale: 1,
};

/*
 * Motion is opt-in and static-first. This head script adds the "motion" class
 * before first paint unless reduced motion is requested; RevealObserver then
 * reveals [data-reveal] elements as they scroll in. If it has not started
 * within four seconds the class is removed, so nothing can stay hidden.
 */
const motionHead = `(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){document.documentElement.classList.add('motion');setTimeout(function(){if(!window.__reveal)document.documentElement.classList.remove('motion')},4000)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionHead }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-[90] bg-gold px-5 py-3 font-semibold text-midnight focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={organisationJsonLd()} />
        <RevealObserver />
      </body>
    </html>
  );
}
