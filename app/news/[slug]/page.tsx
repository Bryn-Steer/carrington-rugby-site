import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StoryRow } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { JsonLd } from "@/components/JsonLd";
import { Lines, Photo } from "@/components/ui";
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

  const more = publishable(articles).filter((a) => a.slug !== article.slug).slice(0, 4);
  const image = article.image ? photos[article.image] : undefined;
  const words = article.body.reduce((n, b) => n + b.text.split(/\s+/).length, 0);
  const minutes = Math.max(1, Math.round(words / 220));

  return (
    <>
      <article>
        <header className="hero-in on-dark bg-night-glow grain overflow-hidden text-white">
          <div className="frame pt-[calc(var(--header-h)+3rem)] pb-12 lg:pb-16">
            <nav aria-label="Breadcrumb" className="text-[0.75rem] font-bold tracking-[0.14em] text-white/65 uppercase" data-hero="fade">
              <ol className="flex flex-wrap gap-2">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true" className="text-gold">/</li>
                <li><Link href="/news" className="hover:text-white">News</Link></li>
              </ol>
            </nav>
            <div className="mt-10 max-w-4xl">
              <p className="flex flex-wrap items-center gap-x-2 text-small text-mist" data-hero="fade">
                <span className="font-bold text-gold">{article.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
              </p>
              <h1 className="mt-5 text-h1">
                <Lines lines={[article.title]} />
              </h1>
              <p className="mt-6 max-w-2xl text-lead text-white/85" data-hero="fade">{article.summary}</p>
              <p className="mt-6 text-small text-mist" data-hero="fade">By {article.author} · {minutes} min read</p>
            </div>
          </div>
          {article.image ? (
            <div className="frame pb-[var(--inset)]">
              <div className="photo aspect-[4/3] sm:aspect-[16/8]">
                <div className="absolute inset-0" data-hero="photo">
                  <Photo name={article.image} sizes="(min-width: 1440px) 1320px, 100vw" box="aspect-[4/3] sm:aspect-[16/8]" priority />
                </div>
              </div>
            </div>
          ) : null}
        </header>

        <div className="frame py-16 lg:py-24">
          <Confirm fact={article} as="div" className="prose-club mx-auto max-w-3xl">
            {article.body.map((b, n) => (b.type === "h2" ? <h2 key={n}>{b.text}</h2> : <p key={n}>{b.text}</p>))}
          </Confirm>
          <div className="mx-auto mt-12 flex max-w-3xl items-center justify-between gap-6 border-t border-line pt-6 text-small text-muted">
            <span>Published by {club.name}.</span>
            <Link href="/news" className="link font-semibold text-ink">All news</Link>
          </div>
        </div>
      </article>

      {more.length ? (
        <section aria-labelledby="more-stories" className="pb-[var(--section)]">
          <div className="frame grid gap-8 lg:grid-cols-12 lg:gap-8">
            <h2 id="more-stories" className="text-h3 lg:col-span-4">More from the club</h2>
            <ul className="border-t border-line lg:col-span-8">
              {more.map((a, n) => <StoryRow key={a.slug} article={a} index={n} />)}
            </ul>
          </div>
        </section>
      ) : null}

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
