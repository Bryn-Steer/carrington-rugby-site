import type { Metadata } from "next";
import { channels, club, contact, siteUrl, socials, training, venueShown } from "@/content/club";
import { homeGround } from "@/content/fixtures";
import { isPublishable } from "@/lib/verification";

export const defaultDescription =
  "Carrington RUFC, “The Pigs”: a friendly grassroots rugby union club in Carrington, Greater Manchester, since 1957. Home games at Trafford MV, Sale. New and returning players welcome, with training on Wednesday evenings.";

interface PageMetaInput {
  title: string;
  /** Use the title as-is, without the "| Carrington RUFC" suffix. */
  absoluteTitle?: boolean;
  description: string;
  path: string;
  image?: string;
}

/** Unique title, description, canonical and Open Graph tags for a page. */
export function pageMetadata({ title, absoluteTitle = false, description, path, image = "/og.jpg" }: PageMetaInput): Metadata {
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${club.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: club.name,
      locale: "en_GB",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: "Carrington RUFC players in red and gold" }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

/** Schema.org SportsOrganization / SportsClub for the whole site. */
export function organisationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    "@id": `${siteUrl}/#club`,
    name: club.name,
    alternateName: [club.longName, "Carrington Pigs", "Carrington Rugby Club"],
    sport: "Rugby union",
    foundingDate: String(club.founded),
    url: siteUrl,
    logo: `${siteUrl}/brand/crest.png`,
    image: `${siteUrl}/og.jpg`,
    email: isPublishable(contact.email) ? contact.email.value : undefined,
    contactPoint: [
      ...(isPublishable(contact.email) ? [{ "@type": "ContactPoint", contactType: "general enquiries", email: contact.email.value, availableLanguage: "English" }] : []),
      { "@type": "ContactPoint", contactType: "quick questions", url: channels.instagram.href, availableLanguage: "English" },
    ],
    areaServed: { "@type": "Place", name: "Carrington, Partington and Trafford, Greater Manchester" },
    memberOf: { "@type": "SportsOrganization", name: club.constituentBody },
    sameAs: socials.filter(isPublishable).map((s) => s.href),
    location: [
      {
        "@type": "SportsActivityLocation",
        name: `${homeGround.name} (home ground)`,
        address: { "@type": "PostalAddress", streetAddress: "Finny Bank Lane", addressLocality: "Sale", addressRegion: "Greater Manchester", postalCode: "M33 6LR", addressCountry: "GB" },
      },
      ...(!venueShown ? [] : [{
        "@type": "SportsActivityLocation",
        name: `${training.venue.value} (training)`,
        address: { "@type": "PostalAddress", addressLocality: "Partington", addressRegion: "Greater Manchester", postalCode: training.postcode.value, addressCountry: "GB" },
      }]),
    ],
  };
}

/** Schema.org WebSite, published by the club. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: club.name,
    url: siteUrl,
    inLanguage: "en-GB",
    publisher: { "@id": `${siteUrl}/#club` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
