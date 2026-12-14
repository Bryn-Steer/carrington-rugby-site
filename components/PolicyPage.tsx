import type { ReactNode } from "react";
import { Crumbs } from "@/components/blocks";
import { CrestWatermark } from "@/components/brand";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

const longDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" });

/**
 * Layout for policy and reference pages: a short scarlet stage (no
 * promotional hero), dates, a contents list for long pages, and a reading
 * column. Section headings in `children` carry ids matching `contents`.
 */
export function PolicyPage({ title, path, intro, updated, review, contents, draft, children }: {
  title: string;
  path: string;
  intro: ReactNode;
  updated: string;
  review?: string;
  contents?: { id: string; label: string }[];
  /** Committee draft: rendered only in development or draft-preview builds. */
  draft?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <section className="hero-in on-red bg-red-glow grain relative isolate overflow-hidden text-white">
        <CrestWatermark className="-top-[30%] -right-[10%] sm:-right-[2%]" size="min(60vw, 460px)" opacity={0.1} />
        <div className="frame pt-[calc(var(--header-h)+2.5rem)] pb-10 sm:pb-14">
          <Crumbs crumbs={[{ href: path, label: title }]} />
          <h1 className="mt-6 max-w-4xl text-h2">{title}</h1>
          <div className="mt-5 max-w-2xl text-lead text-white/90" data-hero="fade">{intro}</div>
          <p className="mt-6 text-small text-white/80" data-hero="fade">
            Last updated <time dateTime={updated}>{longDate(updated)}</time>
            {review ? <> · Next review by <time dateTime={review}>{longDate(review)}</time></> : null}
          </p>
        </div>
      </section>
      <section className="py-[calc(var(--section)*0.6)]">
        <div className="frame grid gap-10 lg:grid-cols-12">
          {contents?.length ? (
            <nav aria-labelledby="contents-title" className="lg:col-span-3">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
                <h2 id="contents-title" className="text-[0.75rem] font-bold tracking-[0.16em] text-red-deep uppercase">On this page</h2>
                <ol className="mt-4 space-y-1 border-l border-line pl-4 text-small">
                  {contents.map((c) => (
                    <li key={c.id}><a href={`#${c.id}`} className="inline-block py-1 text-muted transition-colors hover:text-ink">{c.label}</a></li>
                  ))}
                </ol>
              </div>
            </nav>
          ) : null}
          <div className={`prose-club prose-policy min-w-0 max-w-[44rem] ${contents?.length ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-8 lg:col-start-3"}`}>
            {draft ? (
              <p role="note" className="rounded-[12px] border-2 border-dashed border-red bg-white p-4 text-small font-semibold">
                Draft for committee approval. This page is not published on the live website and is not in force.
              </p>
            ) : null}
            {children}
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: title, path }])} />
    </>
  );
}
