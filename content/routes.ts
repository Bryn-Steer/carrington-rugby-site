import { isDev } from "@/lib/verification";

/**
 * Every public page, in one place. The XML sitemap, the visitor sitemap at
 * /sitemap and the footer's policy links are all generated from this list, so
 * adding or removing a page here keeps all three in step.
 *
 * `status: "draft"` pages exist for committee review only: they render in
 * development (or with NEXT_PUBLIC_SHOW_DRAFTS=true) and are excluded from
 * production builds, the sitemaps and the footer until approved.
 *
 * `updated` is the date the page's content last changed in a way a visitor
 * would notice; it becomes <lastmod> in sitemap.xml.
 */
export type RouteGroup =
  | "The club"
  | "Teams and rugby"
  | "Training and membership"
  | "Fixtures and results"
  | "Community and volunteering"
  | "Sponsorship"
  | "News"
  | "Contact"
  | "Policies and legal information";

export interface SiteRoute {
  path: string;
  label: string;
  group: RouteGroup;
  description: string;
  updated?: string;
  status?: "published" | "draft";
  /** Shown in the footer's policy row. */
  policy?: boolean;
}

export const showDrafts = isDev || process.env.NEXT_PUBLIC_SHOW_DRAFTS === "true";

export const routes: SiteRoute[] = [
  { path: "/", label: "Home", group: "The club", description: "Carrington RUFC, the Pigs", updated: "2026-12-14" },
  { path: "/about", label: "About the club", group: "The club", description: "Who we are and how the club runs", updated: "2026-12-13" },
  { path: "/history", label: "Club history", group: "The club", description: "From Shell Carrington in 1957 to today", updated: "2026-12-13" },
  { path: "/teams", label: "Teams", group: "Teams and rugby", description: "The senior men’s XV", updated: "2026-12-14" },
  { path: "/training", label: "Training", group: "Training and membership", description: "Wednesday evening sessions, and what a first night is like", updated: "2026-12-14" },
  { path: "/membership", label: "Join the club", group: "Training and membership", description: "Playing for the Pigs, whatever your experience", updated: "2026-12-14" },
  { path: "/fixtures", label: "Fixtures, results and league table", group: "Fixtures and results", description: "NOWIRUL Division 5 East, 2026/27", updated: "2026-12-14" },
  { path: "/community", label: "Community", group: "Community and volunteering", description: "Socials, traditions and the people around the club", updated: "2026-12-13" },
  { path: "/volunteer", label: "Volunteer", group: "Community and volunteering", description: "Help on matchdays, behind a camera or with admin", updated: "2026-12-13" },
  { path: "/sponsors", label: "Sponsors and partners", group: "Sponsorship", description: "Supporting your local club", updated: "2026-12-14" },
  { path: "/news", label: "News", group: "News", description: "Stories from the club", updated: "2026-12-13" },
  { path: "/contact", label: "Contact", group: "Contact", description: "Email the club or message us on Instagram", updated: "2026-12-14" },
  { path: "/privacy", label: "Privacy notice", group: "Policies and legal information", description: "How the club uses personal information", updated: "2026-12-14", policy: true },
  { path: "/cookies", label: "Cookies", group: "Policies and legal information", description: "What this website stores on your device", updated: "2026-12-14", policy: true },
  { path: "/terms", label: "Website terms", group: "Policies and legal information", description: "Terms of use for this website", updated: "2026-12-14", policy: true, status: "draft" },
  { path: "/accessibility", label: "Accessibility", group: "Policies and legal information", description: "Accessibility statement for this website", updated: "2026-12-14", policy: true },
  { path: "/safeguarding", label: "Safeguarding", group: "Policies and legal information", description: "Reporting a welfare or safeguarding concern", updated: "2026-12-14", policy: true },
  { path: "/inclusion", label: "Inclusion", group: "Policies and legal information", description: "Equality, diversity and inclusion at the club", updated: "2026-12-14", policy: true, status: "draft" },
  { path: "/sitemap", label: "Sitemap", group: "Policies and legal information", description: "Every page on this website", updated: "2026-12-14", policy: true },
];

export const isLive = (r: SiteRoute) => r.status !== "draft" || showDrafts;

/** Pages that are public in this build. */
export const liveRoutes = routes.filter(isLive);

/** Whether a page may render in this build (drafts 404 in production). */
export function routeIsLive(path: string) {
  const r = routes.find((x) => x.path === path);
  return Boolean(r && isLive(r));
}

export const policyLinks = liveRoutes.filter((r) => r.policy);

export const routeGroups = (list: SiteRoute[] = liveRoutes) =>
  list.reduce<Record<string, SiteRoute[]>>((acc, r) => {
    (acc[r.group] ||= []).push(r);
    return acc;
  }, {});

/** Draft pages ask search engines not to index them, even where they render. */
export const draftRobots = (path: string) =>
  routes.find((r) => r.path === path)?.status === "draft" ? { robots: { index: false, follow: false } } : {};
