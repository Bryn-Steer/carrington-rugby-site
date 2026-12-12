import { Closing, Story } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { Folio, Lines } from "@/components/ui";
import { articles } from "@/content/news";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { publishable } from "@/lib/verification";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "News and match reports",
  description: "News, match reports and stories from Carrington RUFC, the Pigs. Advice for new players, club life and highlights from the archive.",
  path: "/news",
});

export default function NewsPage() {
  const list = publishable(articles).sort((a, b) => b.date.localeCompare(a.date));
  const current = list.filter((a) => a.category !== "From the archive");
  const archive = list.filter((a) => a.category === "From the archive");
  const [lead, second, ...rest] = current;

  return (
    <>
      <section aria-labelledby="news-title" className="hero-in bg-paper pt-32 sm:pt-40">
        <div className="frame">
          <nav aria-label="Breadcrumb" className="label text-stone">
            <ol className="flex gap-2"><li><Link href="/" className="hover:underline">Home</Link></li><li aria-hidden="true" className="opacity-50">/</li><li aria-current="page">Stories</li></ol>
          </nav>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-b-2 border-midnight pb-6">
            <h1 id="news-title" className="text-display">
              <Lines lines={["Stories", <span key="v" className="voice text-red-deep">from the club.</span>]} />
            </h1>
            <p className="label max-w-[16rem] text-stone" data-hero="fade">News, match reports and the occasional tale from the archive.</p>
          </div>
        </div>
      </section>

      <section aria-label="Latest stories" className="bg-paper py-16 sm:py-20">
        <div className="frame grid gap-16 lg:grid-cols-12 lg:gap-10">
          {lead ? <div className="lg:col-span-8"><Story article={lead} size="lead" headingLevel={2} /></div> : <p className="text-lede">Stories will appear here soon.</p>}
          {second ? <div className="lg:col-span-4 lg:pt-24"><Story article={second} headingLevel={2} /></div> : null}
        </div>
        {rest.length ? (
          <div className="frame mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
            {rest.map((a, i) => (
              <div key={a.slug} className={i % 2 ? "lg:col-span-5 lg:col-start-8 lg:mt-24" : "lg:col-span-5"}>
                <Story article={a} headingLevel={2} />
              </div>
            ))}
          </div>
        ) : null}
      </section>

      {archive.length ? (
        <section aria-labelledby="archive" className="border-t border-midnight/10 bg-paper py-section">
          <div className="frame grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Folio>From the archive</Folio>
              <h2 id="archive" className="sr-only">From the archive</h2>
            </div>
            <div className="lg:col-span-9">
              {archive.map((a, i) => <Story key={a.slug} article={a} size="line" index={i + 1} headingLevel={2} />)}
            </div>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="reports" className="border-t border-midnight/10 bg-paper-2 py-16 sm:py-20">
        <div className="frame grid gap-6 lg:grid-cols-12">
          <h2 id="reports" className="text-heading lg:col-span-4">Match reports</h2>
          <p className="text-stone lg:col-span-7 lg:col-start-6">
            Match reports will be published here through the 2026/27 season. Written a report or taken photos at a game? <Link href="/contact" className="link font-semibold text-midnight">Send them to the club</Link> and they could appear here.
          </p>
        </div>
      </section>

      <Closing photo="squadLine" />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "News", path: "/news" }])} />
    </>
  );
}
