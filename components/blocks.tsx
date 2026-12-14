import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { matchday, socials, training, venueShown } from "@/content/club";
import { awaitingResult, carringtonRow, fixtureSources, venueLabel, formatMatchDate, homeGround, league, leagueTable, ordinal, results, ukToday, upcoming, type Match } from "@/content/fixtures";
import { formatArticleDate, type Article } from "@/content/news";
import { photos, type Photo as PhotoData, type PhotoKey } from "@/content/photos";
import { isPublishable, publishable, type Sourced } from "@/lib/verification";
import { Confirm } from "./Confirm";
import { CrestWatermark } from "./brand";
import { Arrow, Eyebrow, Lines, Photo } from "./ui";

const verified: Pick<Sourced, "status" | "source"> = { status: "verified", source: "Standard guidance" };

/* ======================================================================== */
/* Page header: one opening for every inner page                            */
/* ======================================================================== */
type Crumb = { href: string; label: string };

export function Crumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[0.75rem] font-bold tracking-[0.14em] text-white/65 uppercase" data-hero="fade">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
        {crumbs.map((c, i) => (
          <li key={c.href} className="flex items-center gap-2">
            <span aria-hidden="true" className="text-gold">/</span>
            {i === crumbs.length - 1 ? <span aria-current="page" className="text-white">{c.label}</span> : <Link href={c.href} className="transition-colors hover:text-white">{c.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Inner page opening: a campaign stage. With a photograph it runs full
 * bleed behind the title (drifting slightly as the page scrolls); without
 * one the stage is lit scarlet with the crest faded into it. `children`
 * follow on the paper below.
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
  const tight = photo ? Boolean((photos[photo] as PhotoData).tight) : false;
  return (
    <>
      <section className={`hero-in relative isolate overflow-hidden text-white ${photo ? "on-dark bg-night" : "on-red bg-red-glow grain"}`}>
        {photo ? (
          <>
            {/* Photos framed tightly above the heads start below the navigation,
                rising out of the night, so no face sits under the menu. */}
            <div className={`hero-parallax absolute inset-x-0 bottom-0 -z-10 ${tight ? "top-[var(--header-h)] [mask-image:linear-gradient(to_bottom,transparent,#000_2.5rem)]" : "top-0"}`}>
              <div className="absolute inset-0" data-hero="photo">
                <Photo name={photo} bleed={tight ? "calc(min(88svh, 860px) - 72px)" : "min(88svh, 860px)"} priority focus={focus} />
              </div>
            </div>
            <div aria-hidden="true" className={`absolute inset-0 -z-10 ${tight ? "bg-[linear-gradient(to_top,rgb(18_12_13/0.94)_0%,rgb(18_12_13/0.6)_34%,rgb(18_12_13/0.05)_68%,rgb(18_12_13/0)_100%)]" : "bg-[linear-gradient(to_top,rgb(18_12_13/0.94)_0%,rgb(18_12_13/0.6)_34%,rgb(18_12_13/0.05)_68%,rgb(18_12_13/0.45)_100%)]"}`} />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_0%_100%,rgb(200_9_12/0.35),transparent_70%)]" />
          </>
        ) : (
          <CrestWatermark className="-top-[8%] -right-[12%] sm:-right-[4%]" size="min(78vw, 640px)" opacity={0.1} />
        )}
        <div className={`frame flex flex-col justify-end pt-[calc(var(--header-h)+3rem)] pb-12 sm:pb-16 lg:pb-20 ${photo ? "min-h-[min(88svh,860px)]" : "min-h-[min(64svh,620px)]"}`}>
          <Crumbs crumbs={crumbs} />
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h1 className="text-h1 lg:col-span-8">
              <Lines lines={title} />
            </h1>
            {intro || actions ? (
              <div className="lg:col-span-4 lg:pb-2" data-hero="fade" style={{ "--i": 1 } as CSSProperties}>
                {intro ? <div className="text-lead text-white/85">{intro}</div> : null}
                {actions ? <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">{actions}</div> : null}
              </div>
            ) : null}
          </div>
          <span aria-hidden="true" data-hero="rule" className="mt-10 block h-[3px] w-full bg-[linear-gradient(90deg,var(--color-gold)_0_18%,rgb(255_255_255/0.18)_18%)] lg:mt-14" />
        </div>
      </section>
      {children ? <div className="frame pt-12 lg:pt-16">{children}</div> : null}
    </>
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
          <dt className={`text-[0.75rem] font-bold tracking-[0.14em] uppercase ${tone === "dark" ? "text-gold" : "text-red-deep"}`}>{r.label}</dt>
          <dd className="mt-2 text-[clamp(1.75rem,1.3rem+1.3vw,2.5rem)] leading-[0.95] font-extrabold uppercase [font-stretch:66%]">{r.value}</dd>
          {r.sub ? <dd className={`mt-1 text-small ${muted}`}>{r.sub}</dd> : null}
        </Confirm>
      ))}
    </dl>
  );
}

export function trainingFacts(): FactItem[] {
  return [
    { label: "When", value: `${training.day.value}s`, sub: training.time.value, fact: training.day },
    venueShown
      ? { label: "Where", value: training.venue.value, sub: training.postcode.value, fact: training.venue }
      : { label: "Where", value: "Just ask", sub: "Message us and we’ll send this week’s pitch" },
    { label: "Cost", value: "Free to try", sub: "No commitment", fact: training.cost },
    { label: "Bring", value: "Boots and a gum shield", sub: "And something to drink" },
  ];
}

export function matchdayFacts(): FactItem[] {
  return [
    { label: "Matches", value: `${matchday.day.value}s`, sub: "League season", fact: matchday.day },
    { label: "Kick-off", value: "Per fixture", sub: `Recent home games ${matchday.recentHomeKickoff.value}`, fact: matchday.recentHomeKickoff },
    { label: "Home ground", value: homeGround.name, sub: homeGround.address, fact: matchday.venue },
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
              <h3 className="text-[1.2rem] leading-snug font-bold tracking-[-0.01em] sm:text-[1.35rem]">{r.title}</h3>
              {r.text ? <p className={`mt-1.5 max-w-xl text-small ${muted}`}>{r.text}</p> : null}
            </div>
            {r.meta ? <span className={`hidden text-small sm:block ${muted}`}>{r.meta}</span> : null}
            {r.href ? (
              <span className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${tone === "dark" ? "border-line-dark group-hover:border-gold group-hover:bg-gold group-hover:text-ink" : "border-line group-hover:border-red group-hover:bg-red group-hover:text-white"}`}>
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

/** The coming fixtures, soonest first, worked out from today's date; or an honest "to follow" state. */
export function SeasonFixtures({ tone = "dark", limit = 6, today = ukToday() }: { tone?: "light" | "dark"; limit?: number; today?: string }) {
  const fixtures = publishable(upcoming(undefined, today));
  const line = tone === "dark" ? "border-line-dark" : "border-line";
  const muted = tone === "dark" ? "text-mist" : "text-muted";
  if (fixtures.length) {
    return (
      <ol className={`border-t ${line}`}>
        {fixtures.slice(0, limit).map((m) => {
          const home = m.venue === "home";
          return (
            <li key={m.date + m.opponent} className={`grid grid-cols-[4.5rem_1fr] items-center gap-4 border-b py-5 sm:grid-cols-[6rem_1fr_auto] ${line}`}>
              <time dateTime={m.date} className={`text-small ${muted}`}>{formatMatchDate(m.date, { weekday: "short", day: "numeric", month: "short" })}</time>
              <p className="font-semibold">{home ? `Carrington v ${m.opponent}` : `${m.opponent} v Carrington`}</p>
              <p className={`col-start-2 text-small sm:col-start-3 ${muted}`}>{venueLabel(m)} · {m.state ? m.state[0].toUpperCase() + m.state.slice(1) : (m.kickoff ?? "KO tbc")}</p>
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
      <p className="text-h3">Next season’s fixtures to follow</p>
      <p className={`mt-3 max-w-md text-small ${muted}`}>
        Matches appear here once the league publishes them. Until then, team news is shared at Wednesday training and on the club’s channels.
      </p>
      <div className="mt-8"><Rows items={channels} tone={tone} /></div>
    </div>
  );
}

/** Results, Carrington's score first. */
export function ResultsTable({ limit, tone = "light", today = ukToday() }: { limit?: number; tone?: "light" | "dark"; today?: string }) {
  const all = [...awaitingResult(undefined, today).map((m) => ({ ...m, outcomeNote: "Result to follow" })), ...results()];
  const list = limit ? all.slice(0, limit) : all;
  const line = tone === "dark" ? "border-line-dark" : "border-line";
  const muted = tone === "dark" ? "text-mist" : "text-muted";
  return (
    <div>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">Carrington RUFC results, {league.season} season, Carrington’s score first</caption>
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
                <span className={`text-small ${muted}`}>{venueLabel(m)}{m.outcome ? <span className="sm:hidden"> · {outcomeLabel(m.outcome)}</span> : null}</span>
              </th>
              <td className="hidden py-5 pr-4 align-top sm:table-cell">
                {m.outcome ? <span className={`inline-block rounded-full px-2.5 py-1 text-[0.6875rem] font-bold tracking-[0.12em] uppercase ${m.outcome === "W" ? "bg-gold text-ink" : tone === "dark" ? "bg-white/10 text-mist" : "bg-ink/[0.07] text-muted"}`}>{outcomeLabel(m.outcome)}</span> : null}
              </td>
              <td className="py-5 text-right align-top">
                {m.score ? (
                  <span className="tabular text-[1.9rem] leading-none font-extrabold [font-stretch:66%] sm:text-[2.4rem]">
                    <span className={m.outcome === "W" ? (tone === "dark" ? "text-gold" : "text-red") : ""}>{m.score.carrington}</span>
                    <span className={`px-1.5 ${muted}`}>–</span>
                    {m.score.opponent}
                  </span>
                ) : (
                  <span className={`text-small ${muted}`}>{m.outcomeNote}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={`mt-4 border-t pt-4 text-small ${line} ${muted}`}>{league.name}, {league.season}. Walkovers count as wins in the league but have no score.</p>
    </div>
  );
}

/** The league table as the league publishes it, Carrington highlighted. */
export function LeagueTable({ tone = "light" }: { tone?: "light" | "dark" }) {
  const line = tone === "dark" ? "border-line-dark" : "border-line";
  const muted = tone === "dark" ? "text-mist" : "text-muted";
  const num = "py-4 pl-2 text-right align-middle tabular sm:pl-3";
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{league.name} table, {league.season}, as published by the league on {formatMatchDate(leagueTable.asOf, { day: "numeric", month: "long", year: "numeric" })}</caption>
          <thead>
            <tr className={`text-small ${muted}`}>
              <th scope="col" className="w-8 pb-3 font-normal sm:w-10"><abbr title="Position" className="no-underline">Pos</abbr></th>
              <th scope="col" className="pb-3 font-normal">Team</th>
              <th scope="col" className="pb-3 pl-2 text-right font-normal sm:pl-3"><abbr title="Played" className="no-underline">P</abbr></th>
              <th scope="col" className="pb-3 pl-2 text-right font-normal sm:pl-3"><abbr title="Won" className="no-underline">W</abbr></th>
              <th scope="col" className="hidden pb-3 pl-2 text-right font-normal sm:table-cell sm:pl-3"><abbr title="Drawn" className="no-underline">D</abbr></th>
              <th scope="col" className="pb-3 pl-2 text-right font-normal sm:pl-3"><abbr title="Lost" className="no-underline">L</abbr></th>
              <th scope="col" className="hidden pb-3 pl-2 text-right font-normal sm:table-cell sm:pl-3"><abbr title="Points difference" className="no-underline">+/−</abbr></th>
              <th scope="col" className="pb-3 pl-2 text-right font-normal sm:pl-3"><abbr title="League points" className="no-underline">Pts</abbr></th>
            </tr>
          </thead>
          <tbody>
            {leagueTable.rows.map((r) => {
              const us = r.team === "Carrington";
              const diff = r.pointsFor - r.pointsAgainst;
              return (
                <tr key={r.team} className={`border-t ${line} ${us ? (tone === "dark" ? "text-gold" : "text-red-deep") : ""}`} aria-current={us ? "true" : undefined}>
                  <td className={`py-4 align-middle tabular ${us ? "font-extrabold" : muted}`}>{r.position}</td>
                  <th scope="row" className={`py-4 align-middle ${us ? "font-extrabold" : "font-semibold"}`}>{r.team}</th>
                  <td className={num}>{r.played}</td>
                  <td className={num}>{r.won}</td>
                  <td className={`${num} hidden sm:table-cell`}>{r.drawn}</td>
                  <td className={num}>{r.lost}</td>
                  <td className={`${num} hidden sm:table-cell`}>{diff > 0 ? `+${diff}` : diff < 0 ? `−${-diff}` : 0}</td>
                  <td className={`${num} text-[1.35rem] leading-none font-extrabold [font-stretch:66%]`}>{r.points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className={`mt-4 border-t pt-4 text-small ${line} ${muted}`}>
        As published by the league after the games of {formatMatchDate(leagueTable.asOf, { day: "numeric", month: "long", year: "numeric" })}.{" "}
        <a href={league.url} target="_blank" rel="noopener noreferrer" className="link font-semibold">Full table on the league site<span className="sr-only"> (opens in a new tab)</span></a>
      </p>
    </div>
  );
}

/** "3rd in NOWIRUL Division 5 East, 32 points" from the published table. */
export function leagueStanding() {
  const row = carringtonRow();
  return row ? { ...row, label: `${ordinal(row.position)} in ${league.name}` } : undefined;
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
            <Photo name={article.image} sizes={large ? "(min-width: 1440px) 1320px, 100vw" : "(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"} box={large ? "aspect-[4/3] lg:aspect-[3/2]" : "aspect-[4/3]"} scale={1.05} />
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
