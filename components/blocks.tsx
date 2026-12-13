import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { matchday, socials, training } from "@/content/club";
import { archiveSeasonLabel, fixtureSources, formatMatchDate, resultsArchive, upcomingFixtures, type Match } from "@/content/fixtures";
import { formatArticleDate, type Article } from "@/content/news";
import type { PhotoKey } from "@/content/photos";
import { isPublishable, publishable, type Sourced } from "@/lib/verification";
import { Confirm } from "./Confirm";
import { Arrow, Eyebrow, Lines, Photo } from "./ui";

const verified: Pick<Sourced, "status" | "source"> = { status: "verified", source: "Standard guidance" };

/* ======================================================================== */
/* Page header: one opening for every inner page                            */
/* ======================================================================== */
type Crumb = { href: string; label: string };

function Crumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-small text-muted" data-hero="fade">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href="/" className="transition-colors hover:text-ink">Home</Link></li>
        {crumbs.map((c, i) => (
          <li key={c.href} className="flex items-center gap-2">
            <span aria-hidden="true" className="opacity-40">/</span>
            {i === crumbs.length - 1 ? <span aria-current="page" className="text-ink">{c.label}</span> : <Link href={c.href} className="transition-colors hover:text-ink">{c.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Inner page opening: breadcrumb, a confident title, a short intro beside
 * it, and optionally a wide photograph beneath.
 */
export function PageHeader({ title, intro, crumbs, photo, focus, actions, children }: {
  title: ReactNode[];
  intro?: ReactNode;
  crumbs: Crumb[];
  photo?: PhotoKey;
  focus?: string;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="hero-in">
      <div className="frame pt-10 pb-12 sm:pt-14 lg:pt-20 lg:pb-16">
        <Crumbs crumbs={crumbs} />
        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className="text-h1 lg:col-span-7">
            <Lines lines={title} />
          </h1>
          {intro || actions ? (
            <div className="lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9" data-hero="fade" style={{ "--i": 1 } as CSSProperties}>
              {intro ? <div className="text-lead text-muted">{intro}</div> : null}
              {actions ? <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">{actions}</div> : null}
            </div>
          ) : null}
        </div>
        {children}
      </div>
      {photo ? (
        <div className="frame">
          <div className="photo aspect-[4/3] sm:aspect-[16/8] lg:aspect-[16/7]">
            <div className="absolute inset-0" data-hero="photo">
              <Photo name={photo} sizes="(min-width: 1440px) 1320px, 100vw" priority focus={focus} />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

/* ======================================================================== */
/* Facts: a row of labelled values, separated by hairlines                  */
/* ======================================================================== */
export type FactItem = { label: string; value: ReactNode; sub?: ReactNode; fact?: Pick<Sourced, "status" | "source" | "note"> };

export function FactGrid({ items, tone = "light", columns = 4 }: { items: FactItem[]; tone?: "light" | "dark"; columns?: 2 | 3 | 4 }) {
  const cols = columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  const line = tone === "dark" ? "border-line-dark" : "border-line";
  const muted = tone === "dark" ? "text-mist" : "text-muted";
  return (
    <dl className={`grid gap-x-8 ${cols}`}>
      {items.map((r, i) => (
        <Confirm key={r.label} fact={r.fact ?? verified} as="div" className={`border-t py-6 ${line}`} reveal={i}>
          <dt className={`text-small ${muted}`}>{r.label}</dt>
          <dd className="mt-2 text-h3">{r.value}</dd>
          {r.sub ? <dd className={`mt-1 text-small ${muted}`}>{r.sub}</dd> : null}
        </Confirm>
      ))}
    </dl>
  );
}

export function trainingFacts(): FactItem[] {
  return [
    { label: "When", value: `${training.day.value}s`, sub: training.time.value, fact: training.day },
    { label: "Where", value: training.venue.value, sub: training.postcode.value, fact: training.venue },
    { label: "Cost", value: "Free to try", sub: "No commitment", fact: training.cost },
    { label: "Bring", value: "Boots and a gum shield", sub: "And something to drink" },
  ];
}

export function matchdayFacts(): FactItem[] {
  return [
    { label: "Matches", value: `${matchday.day.value}s`, sub: "League season", fact: matchday.day },
    { label: "Kick-off", value: matchday.kickoff.value.replace("Usually ", ""), sub: "Usually", fact: matchday.kickoff },
    { label: "Venue", value: "Confirmed per fixture", sub: "Home and away", fact: matchday.venue },
  ];
}

/* ======================================================================== */
/* Rows: a list separated by hairlines, optionally linked                   */
/* ======================================================================== */
export type RowItem = { title: ReactNode; text?: ReactNode; href?: string; meta?: ReactNode; external?: boolean };

export function Rows({ items, tone = "light", numbered = false }: { items: RowItem[]; tone?: "light" | "dark"; numbered?: boolean }) {
  const line = tone === "dark" ? "border-line-dark" : "border-line";
  const muted = tone === "dark" ? "text-mist" : "text-muted";
  return (
    <ul className={`border-t ${line}`}>
      {items.map((r, i) => {
        const body = (
          <>
            {numbered ? <span className={`tabular text-small ${muted}`} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span> : null}
            <div className="min-w-0 flex-1">
              <h3 className="text-[1.2rem] leading-snug font-semibold tracking-[-0.015em] sm:text-[1.3rem]">{r.title}</h3>
              {r.text ? <p className={`mt-1.5 max-w-xl text-small ${muted}`}>{r.text}</p> : null}
            </div>
            {r.meta ? <span className={`hidden text-small sm:block ${muted}`}>{r.meta}</span> : null}
            {r.href ? (
              <span className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${tone === "dark" ? "border-line-dark group-hover:bg-white group-hover:text-ink" : "border-line group-hover:bg-ink group-hover:text-white"}`}>
                <Arrow className="size-3.5" />
              </span>
            ) : null}
          </>
        );
        const cls = "flex items-center gap-5 py-6 sm:gap-8";
        return (
          <li key={i} className={`border-b ${line}`} data-reveal="" style={{ "--i": i } as CSSProperties}>
            {r.href ? (
              r.external ? (
                <a href={r.href} target="_blank" rel="noopener noreferrer" className={`group ${cls}`}>
                  {body}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <Link href={r.href} className={`group ${cls}`}>{body}</Link>
              )
            ) : (
              <div className={cls}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* ======================================================================== */
/* Matchday                                                                  */
/* ======================================================================== */
function outcomeLabel(o?: Match["outcome"]) {
  return o === "W" ? "Won" : o === "L" ? "Lost" : o === "D" ? "Drawn" : "";
}

/** Confirmed fixtures if there are any, otherwise an honest "to follow" state. */
export function SeasonFixtures({ tone = "dark" }: { tone?: "light" | "dark" }) {
  const fixtures = publishable(upcomingFixtures);
  const line = tone === "dark" ? "border-line-dark" : "border-line";
  const muted = tone === "dark" ? "text-mist" : "text-muted";
  if (fixtures.length) {
    return (
      <ol className={`border-t ${line}`}>
        {fixtures.slice(0, 6).map((m) => {
          const home = m.venue === "home";
          return (
            <li key={m.date + m.opponent} className={`grid grid-cols-[4.5rem_1fr] items-center gap-4 border-b py-5 sm:grid-cols-[6rem_1fr_auto] ${line}`}>
              <time dateTime={m.date} className={`text-small ${muted}`}>{formatMatchDate(m.date, { weekday: "short", day: "numeric", month: "short" })}</time>
              <p className="font-semibold">{home ? `Carrington v ${m.opponent}` : `${m.opponent} v Carrington`}</p>
              <p className={`col-start-2 text-small sm:col-start-3 ${muted}`}>{home ? "Home" : "Away"} · {m.kickoff ?? "KO tbc"}</p>
            </li>
          );
        })}
      </ol>
    );
  }
  const channels = [
    ...fixtureSources.filter(isPublishable).map((c) => ({ title: c.label, text: c.note, href: c.href, external: true })),
    ...socials.filter(isPublishable).map((s) => ({ title: `${s.label} ${s.handle}`, text: "Team news and match updates", href: s.href, external: true })),
  ];
  return (
    <div>
      <p className="text-h3">2026/27 fixtures to follow</p>
      <p className={`mt-3 max-w-md text-small ${muted}`}>
        Matches appear here once the fixture secretary confirms them. Until then, team news is shared at Wednesday training and on the club’s channels.
      </p>
      <div className="mt-8"><Rows items={channels} tone={tone} /></div>
    </div>
  );
}

/** Results, Carrington's score first. */
export function ResultsTable({ limit, tone = "light" }: { limit?: number; tone?: "light" | "dark" }) {
  const list = limit ? resultsArchive.slice(0, limit) : resultsArchive;
  const line = tone === "dark" ? "border-line-dark" : "border-line";
  const muted = tone === "dark" ? "text-mist" : "text-muted";
  return (
    <div>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">Carrington RUFC results, {archiveSeasonLabel} season, Carrington’s score first</caption>
        <thead>
          <tr className={`text-small ${muted}`}>
            <th scope="col" className="pb-3 font-normal">Date</th>
            <th scope="col" className="pb-3 font-normal">Opponent</th>
            <th scope="col" className="hidden pb-3 font-normal sm:table-cell">Result</th>
            <th scope="col" className="pb-3 text-right font-normal">Score</th>
          </tr>
        </thead>
        <tbody>
          {list.map((m) => (
            <tr key={m.date + m.opponent} className={`border-t ${line}`}>
              <td className={`w-20 py-5 pr-4 align-top text-small whitespace-nowrap sm:w-28 ${muted}`}>
                <time dateTime={m.date}>{formatMatchDate(m.date, { day: "numeric", month: "short" })}</time>
              </td>
              <th scope="row" className="py-5 pr-4 align-top font-normal">
                <span className="block font-semibold">{m.opponent}</span>
                <span className={`text-small ${muted}`}>{m.venue === "home" ? "Home" : "Away"}<span className="sm:hidden"> · {outcomeLabel(m.outcome)}</span></span>
              </th>
              <td className={`hidden py-5 pr-4 align-top text-small sm:table-cell ${m.outcome === "W" ? "" : muted}`}>{outcomeLabel(m.outcome)}</td>
              <td className="py-5 text-right align-top">
                {m.score ? (
                  <span className="tabular text-[1.35rem] leading-none font-semibold tracking-[-0.02em] sm:text-[1.6rem]">
                    {m.score.carrington}<span className={`px-1 ${muted}`}>–</span>{m.score.opponent}
                  </span>
                ) : (
                  <span className={`text-small ${muted}`}>{m.outcomeNote}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={`mt-4 border-t pt-4 text-small ${line} ${muted}`}>{resultsArchive[0]?.competition}, {archiveSeasonLabel}. The most recent results the club has published.</p>
    </div>
  );
}

/* ======================================================================== */
/* Stories                                                                   */
/* ======================================================================== */
export function StoryMeta({ article }: { article: Article }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 text-small text-muted">
      <span className="font-semibold text-red-deep">{article.category}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
    </p>
  );
}

/** A story with its photograph: used in grids. */
export function StoryCard({ article, headingLevel = 3, large = false, index = 0 }: { article: Article; headingLevel?: 2 | 3; large?: boolean; index?: number }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <Confirm fact={article} as="div" className="h-full">
      <article className="group relative flex h-full flex-col" data-reveal="" style={{ "--i": index } as CSSProperties}>
        {article.image ? (
          <div className={`photo zoom ${large ? "aspect-[4/3] lg:aspect-[3/2]" : "aspect-[4/3]"}`}>
            <Photo name={article.image} sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"} />
          </div>
        ) : null}
        <div className="pt-5">
          <StoryMeta article={article} />
          <H className={`mt-2.5 ${large ? "text-h2 lg:text-[2.4rem]" : "text-h3"}`}>
            <Link href={`/news/${article.slug}`} className="after:absolute after:inset-0">
              <span className="link [background-size:0%_1px] group-hover:[background-size:100%_1px]">{article.title}</span>
            </Link>
          </H>
          {large || article.summary ? <p className={`mt-3 text-muted ${large ? "max-w-xl text-lead" : "line-clamp-2 text-small"}`}>{article.summary}</p> : null}
        </div>
      </article>
    </Confirm>
  );
}

/** A story as a single line: used for archives. */
export function StoryRow({ article, index = 0 }: { article: Article; index?: number }) {
  return (
    <Confirm fact={article} as="li" className="border-b border-line">
      <div data-reveal="" style={{ "--i": index } as CSSProperties}>
        <Link href={`/news/${article.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
          <span className="text-[1.15rem] font-semibold tracking-[-0.015em] transition-colors group-hover:text-red-deep">{article.title}</span>
          <span className="text-small text-muted"><time dateTime={article.date}>{formatArticleDate(article.date)}</time></span>
        </Link>
      </div>
    </Confirm>
  );
}

/* ======================================================================== */
/* Small helpers                                                             */
/* ======================================================================== */
export function Kicker({ children }: { children: ReactNode }) {
  return <Eyebrow>{children}</Eyebrow>;
}
