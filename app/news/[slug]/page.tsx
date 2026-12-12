import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JoinBand, NewsCard } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/ui";
import { club, siteUrl } from "@/content/club";
import { articles, formatArticleDate, getArticle } from "@/content/news";
import { photos } from "@/content/photos";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { isPublishable, publishable } from "@/lib/verification";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishable(articles).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const meta = pageMetadata({ title: a.title, description: a.summary, path: `/news/${a.slug}` });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: a.date } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || !isPublishable(article)) notFound();

  const more = publishable(articles).filter((a) => a.slug !== article.slug).slice(0, 3);
  const image = article.image ? photos[article.image] : undefined;

  return (
    <>
      <article>
        <header className="on-navy bg-navy pt-32 pb-14 text-white sm:pt-40">
          <div className="frame max-w-5xl">
            <nav aria-label="Breadcrumb" className="kicker mb-6 text-mist">
              <ol className="flex flex-wrap gap-2">
                <li><Link href="/" className="hover:text-white hover:underline">Home</Link></li>
                <li className="flex gap-2"><span aria-hidden="true">/</span><Link href="/news" className="hover:text-white hover:underline">News</Link></li>
              </ol>
            </nav>
            <p className="kicker text-gold">
              {article.category}, <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
            </p>
            <h1 className="mt-4 text-display uppercase">{article.title}</h1>
            <p className="mt-6 max-w-2xl text-lede text-mist">{article.summary}</p>
          </div>
        </header>
        {article.image ? (
          <div className="relative">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-navy" />
            <div className="frame relative max-w-6xl">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Photo name={article.image} sizes="(min-width: 1152px) 1100px, 100vw" priority />
              </div>
            </div>
          </div>
        ) : null}
        <div className="frame grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <aside className="lg:col-span-3">
            <p className="text-sm text-slate">By {article.author}</p>
            <div aria-hidden="true" className="halves mt-4 h-2 w-20 [--halves-angle:90deg]" />
          </aside>
          <Confirm fact={article} as="div" className="prose-club lg:col-span-7">
            {article.body.map((b, i) => (b.type === "h2" ? <h2 key={i} className="uppercase">{b.text}</h2> : <p key={i}>{b.text}</p>))}
          </Confirm>
        </div>
      </article>

      {more.length ? (
        <section aria-labelledby="more-news" className="bg-chalk py-section">
          <div className="frame">
            <h2 id="more-news" className="text-title uppercase">More from the club</h2>
            <ul className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((a) => <li key={a.slug}><NewsCard article={a} /></li>)}
            </ul>
          </div>
        </section>
      ) : null}

      <JoinBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: article.title,
          description: article.summary,
          datePublished: article.date,
          author: { "@type": "Organization", name: club.name, url: siteUrl },
          publisher: { "@id": `${siteUrl}/#club` },
          mainEntityOfPage: `${siteUrl}/news/${article.slug}`,
          image: image ? [`${siteUrl}${image.src}`] : undefined,
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "News", path: "/news" }, { name: article.title, path: `/news/${article.slug}` }])} />
    </>
  );
}
