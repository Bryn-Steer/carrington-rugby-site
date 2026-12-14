import Link from "next/link";
import { PolicyPage } from "@/components/PolicyPage";
import { articles } from "@/content/news";
import { liveRoutes, routeGroups } from "@/content/routes";
import { publishable } from "@/lib/verification";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sitemap",
  description: "Every page on the Carrington RUFC website, grouped by topic: the club, rugby, training and joining, fixtures, community, news, sponsorship, contact and policies.",
  path: "/sitemap",
});

/** Generated from content/routes.ts and the published news, so it can’t drift from the site. */
export default function SitemapPage() {
  const groups = routeGroups(liveRoutes.filter((r) => r.path !== "/sitemap"));
  const stories = publishable(articles);
  return (
    <PolicyPage title="Sitemap" path="/sitemap" updated="2026-12-14" intro={<p>Every page on this website, in one place.</p>}>
      <div className="grid gap-x-10 gap-y-2 sm:grid-cols-2">
        {Object.entries(groups).map(([group, list]) => (
          <section key={group} aria-labelledby={`g-${list[0].path}`} className="break-inside-avoid">
            <h2 id={`g-${list[0].path}`}>{group}</h2>
            <ul>
              {list.map((r) => (
                <li key={r.path}>
                  <Link href={r.path}>{r.label}</Link>
                  <span className="block text-small text-muted">{r.description}</span>
                </li>
              ))}
              {group === "News"
                ? stories.map((a) => (
                    <li key={a.slug}><Link href={`/news/${a.slug}`}>{a.title}</Link></li>
                  ))
                : null}
            </ul>
          </section>
        ))}
      </div>
    </PolicyPage>
  );
}
