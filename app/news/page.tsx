import { JoinBand, NewsCard, PageHero } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { articles } from "@/content/news";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { publishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "News and match reports",
  description: "News, match reports and stories from Carrington RUFC, the Pigs. Advice for new players, club life and highlights from the archive.",
  path: "/news",
});

export default function NewsPage() {
  const list = publishable(articles).sort((a, b) => b.date.localeCompare(a.date));
  const [lead, ...rest] = list;
  const current = rest.filter((a) => a.category !== "From the archive");
  const archive = rest.filter((a) => a.category === "From the archive");

  return (
    <>
      <PageHero
        title="News and match reports"
        intro={<p>Club news, match reports and the occasional story from the archive.</p>}
        crumbs={[{ href: "/news", label: "News" }]}
      />

      <section aria-label="Latest news" className="py-section">
        <div className="frame">
          {lead ? <NewsCard article={lead} size="lead" headingLevel={2} /> : <p className="text-lede">News will appear here soon.</p>}
          {current.length ? (
            <ul className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {current.map((a) => <li key={a.slug}><NewsCard article={a} headingLevel={2} /></li>)}
            </ul>
          ) : null}
        </div>
      </section>

      {archive.length ? (
        <section aria-labelledby="archive" className="bg-chalk py-section">
          <div className="frame">
            <h2 id="archive" className="text-title uppercase">From the archive</h2>
            <ul className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {archive.map((a) => <li key={a.slug}><NewsCard article={a} /></li>)}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="border-t border-navy/10 py-14">
        <div className="frame max-w-3xl">
          <h2 className="text-heading uppercase">Match reports</h2>
          <p className="mt-3 text-slate">
            Match reports will be published here through the 2026/27 season. Written a report or taken photos at a game? Send them to the club and they could appear here.
          </p>
        </div>
      </section>

      <JoinBand />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "News", path: "/news" }])} />
    </>
  );
}
