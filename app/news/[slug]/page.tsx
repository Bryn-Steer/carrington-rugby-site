import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Closing, Story, StoryMeta } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { JsonLd } from "@/components/JsonLd";
import { Lines, Photo } from "@/components/ui";
import { club, siteUrl } from "@/content/club";
import { articles, getArticle } from "@/content/news";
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
        <header className="hero-in bg-paper pt-32 sm:pt-40">
          <div className="frame">
            <nav aria-label="Breadcrumb" className="label text-stone">
              <ol className="flex flex-wrap gap-2">
                <li><Link href="/" className="hover:underline">Home</Link></li>
                <li aria-hidden="true" className="opacity-50">/</li>
                <li><Link href="/news" className="hover:underline">Stories</Link></li>
              </ol>
            </nav>
            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-10">
                <StoryMeta article={article} />
                <h1 className="mt-6 text-[clamp(2.8rem,6.6vw,7rem)] leading-[0.86]">
                  <Lines lines={[article.title]} />
                </h1>
              </div>
            </div>
            <div className="mt-10 grid gap-6 border-t border-midnight/15 pt-6 lg:grid-cols-12" data-hero="fade">
              <p className="text-lede lg:col-span-7">{article.summary}</p>
              <p className="label text-stone lg:col-span-3 lg:col-start-10 lg:text-right">By {article.author} · {minutes} min read</p>
            </div>
          </div>
          {article.image ? (
            <div className="frame mt-14">
              <div className="slant-host">
                <div className="slant-br relative aspect-[16/10] overflow-hidden bg-navy sm:aspect-[2/1] [--slant-scale:0.14]">
                  <div className="absolute inset-0" data-hero="photo">
                    <Photo name={article.image} sizes="(min-width: 1600px) 1500px, 100vw" priority />
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </header>

        <div className="bg-paper">
          <div className="frame grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <span aria-hidden="true" className="split-mark text-2xl" />
                <p className="mt-4 text-sm text-stone">Published by {club.name}.</p>
                <Link href="/news" className="link mt-3 inline-block text-sm font-semibold">All stories</Link>
              </div>
            </aside>
            <Confirm fact={article} as="div" className="prose-club lg:col-span-7">
              {article.body.map((b, i) => (b.type === "h2" ? <h2 key={i}>{b.text}</h2> : <p key={i}>{b.text}</p>))}
            </Confirm>
          </div>
        </div>
      </article>

      {more.length ? (
        <section aria-labelledby="more-stories" className="border-t border-midnight/10 bg-paper py-section">
          <div className="frame grid gap-10 lg:grid-cols-12">
            <h2 id="more-stories" className="text-heading lg:col-span-3">More from the club</h2>
            <div className="lg:col-span-9">
              {more.map((a, i) => <Story key={a.slug} article={a} size="line" index={i + 1} />)}
            </div>
          </div>
        </section>
      ) : null}

      <Closing photo="duskPlayer" />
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
