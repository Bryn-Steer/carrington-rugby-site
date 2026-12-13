import Link from "next/link";
import { PageHeader, StoryCard, StoryRow } from "@/components/blocks";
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
  const current = list.filter((a) => a.category !== "From the archive");
  const archive = list.filter((a) => a.category === "From the archive");
  const [lead, ...rest] = current;

  return (
    <>
      <PageHeader
        title={["News from the club."]}
        crumbs={[{ href: "/news", label: "News" }]}
        intro={<p>News, advice for new players, and the occasional tale from the archive.</p>}
      />

      <section aria-label="Latest stories" className="pb-[var(--section)]">
        <div className="frame">
          {lead ? <StoryCard article={lead} headingLevel={2} large /> : <p className="text-lead">Stories will appear here soon.</p>}
          {rest.length ? (
            <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((a, n) => <StoryCard key={a.slug} article={a} headingLevel={2} index={n % 3} />)}
            </div>
          ) : null}
        </div>
      </section>

      {archive.length ? (
        <section aria-labelledby="archive" className="pb-[var(--section)]">
          <div className="frame grid gap-8 lg:grid-cols-12 lg:gap-8">
            <h2 id="archive" className="text-h3 lg:col-span-4">From the archive</h2>
            <ul className="border-t border-line lg:col-span-8">
              {archive.map((a, n) => <StoryRow key={a.slug} article={a} index={n} />)}
            </ul>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="reports" className="pb-[var(--section)]">
        <div className="frame">
          <div className="grid gap-6 rounded-[var(--radius-lg)] bg-sand p-8 sm:p-12 lg:grid-cols-12 lg:gap-8">
            <h2 id="reports" className="text-h3 lg:col-span-4">Match reports</h2>
            <p className="text-muted lg:col-span-7 lg:col-start-6">
              Match reports will be published here through the 2026/27 season. Written a report or taken photos at a game? <Link href="/contact" className="link font-semibold text-ink">Send them to the club</Link> and they could appear here.
            </p>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "News", path: "/news" }])} />
    </>
  );
}
