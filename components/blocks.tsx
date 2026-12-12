import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { matchday, socials, training } from "@/content/club";
import { archiveSeasonLabel, fixtureSources, formatMatchDate, resultsArchive, upcomingFixtures, type Match } from "@/content/fixtures";
import { formatArticleDate, type Article } from "@/content/news";
import type { PhotoKey } from "@/content/photos";
import { isPublishable, publishable } from "@/lib/verification";
import { Confirm } from "./Confirm";
import { Arrow, ButtonLink, Frame, Lines, Photo, TextLink } from "./ui";

/* ======================================================================== */
/* Page openings. Three compositions so inner pages never feel stamped out.  */
/* ======================================================================== */
type Crumb = { href: string; label: string };

function Crumbs({ crumbs, tone }: { crumbs: Crumb[]; tone: "dark" | "light" }) {
  return (
    <nav aria-label="Breadcrumb" className={`label ${tone === "dark" ? "text-fog" : "text-stone"}`}>
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href="/" className="hover:underline">Home</Link></li>
        {crumbs.map((c, i) => (
          <li key={c.href} className="flex items-center gap-2">
            <span aria-hidden="true" className="opacity-50">/</span>
            {i === crumbs.length - 1 ? <span aria-current="page">{c.label}</span> : <Link href={c.href} className="hover:underline">{c.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Midnight opening with the crest-slant photo window on the right.
 * For the pages that carry the club's identity: teams, training, fixtures.
 */
export function IntroWindow({ title, intro, photo, crumbs, aside, focus }: {
  title: ReactNode[];
  intro?: ReactNode;
  photo: PhotoKey;
  crumbs: Crumb[];
  aside?: ReactNode;
  focus?: string;
}) {
  return (
    <section className="on-dark hero-in relative isolate overflow-hidden bg-midnight text-bone">
      <div className="slant-host absolute inset-y-0 right-0 hidden w-[40%] lg:block xl:w-[46%]">
        <div className="slant-bl absolute inset-0 [--slant-scale:0.9]">
          <div className="absolute inset-0" data-hero="photo">
            <Photo name={photo} sizes="(min-width: 1280px) 46vw, 40vw" priority focus={focus} />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-midnight/50 to-transparent" />
          </div>
        </div>
      </div>
      <div className="frame relative grid content-end gap-10 pt-36 pb-14 sm:pt-44 lg:min-h-[min(92svh,60rem)] lg:grid-cols-12 lg:pt-32 lg:pb-20">
        <div className="lg:col-span-7 lg:pr-10 xl:pr-0">
          <Crumbs crumbs={crumbs} tone="dark" />
          <h1 className="mt-8 text-display">
            <Lines lines={title} />
          </h1>
          {intro ? <div className="mt-8 max-w-xl text-lede text-fog" data-hero="fade">{intro}</div> : null}
          {aside ? <div className="mt-12 max-w-xl" data-hero="fade" style={{ "--i": 2 } as CSSProperties}>{aside}</div> : null}
        </div>
      </div>
      {/* Mobile: the photograph sits beneath, still on the slant */}
      <div className="slant-host relative aspect-[4/3] lg:hidden">
        <div className="slant-tr absolute inset-0 [--slant-scale:0.6]">
          <div className="absolute inset-0" data-hero="photo">
            <Photo name={photo} sizes="100vw" focus={focus} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Paper opening: typographic, editorial, with an optional photograph that breaks the grid. */
export function IntroPaper({ title, intro, crumbs, photo, children }: {
  title: ReactNode[];
  intro?: ReactNode;
  crumbs: Crumb[];
  photo?: PhotoKey;
  children?: ReactNode;
}) {
  return (
    <section className="hero-in relative bg-paper pt-32 sm:pt-40">
      <div className="frame">
        <Crumbs crumbs={crumbs} tone="light" />
        <h1 className="mt-8 max-w-[16ch] text-display">
          <Lines lines={title} />
        </h1>
        <div className="mt-10 grid gap-8 border-t border-midnight/15 pt-8 lg:grid-cols-12" data-hero="fade">
          {intro ? <div className="text-lede lg:col-span-6">{intro}</div> : null}
          {children ? <div className="lg:col-span-5 lg:col-start-8">{children}</div> : null}
        </div>
      </div>
      {photo ? (
        <div className="frame mt-14 sm:mt-20">
          <div className="slant-host">
            <div className="slant-br relative aspect-[16/9] overflow-hidden bg-navy sm:aspect-[21/9] [--slant-scale:0.18]">
              <div className="absolute inset-0" data-hero="photo">
                <Photo name={photo} sizes="100vw" priority />
              </div>
            </div>
          </div>
        </div>
      ) : <div className="h-14 sm:h-20" />}
    </section>
  );
}

/* ======================================================================== */
/* Training: the facts as a timetable                                       */
/* ======================================================================== */
export function TrainingTimetable({ tone = "light" }: { tone?: "light" | "dark" }) {
  const muted = tone === "dark" ? "text-fog" : "text-stone";
  const rows = [
    { label: "When", value: `${training.day.value}s`, sub: training.time.value, fact: training.day },
    { label: "Where", value: training.venue.value, sub: training.postcode.value, fact: training.venue },
    { label: "Cost", value: training.cost.value, sub: "No commitment", fact: training.cost },
    { label: "Bring", value: "Boots and a gum shield", sub: "And something to drink", fact: { status: "verified" as const, source: "Standard RFU player kit guidance" } },
  ];
  return (
    <dl className={`grid border-t ${tone === "dark" ? "border-white/15" : "border-midnight/15"}`}>
      {rows.map((r, i) => (
        <Confirm key={r.label} fact={r.fact} as="div" className={`grid grid-cols-[5rem_1fr] items-baseline gap-4 border-b py-5 sm:grid-cols-[8rem_1fr_auto] ${tone === "dark" ? "border-white/15" : "border-midnight/15"}`}>
          <dt className={`label ${muted}`}>
            <span className={tone === "dark" ? "text-gold" : "text-red-deep"}>{String(i + 1).padStart(2, "0")}</span> {r.label}
          </dt>
          <dd className="font-display text-[clamp(1.5rem,2.6vw,2.3rem)] leading-none font-bold tracking-[-0.02em] [font-variation-settings:'wdth'_75,'opsz'_48]">{r.value}</dd>
          <dd className={`col-start-2 text-[0.95rem] sm:col-start-3 sm:text-right ${muted}`}>{r.sub}</dd>
        </Confirm>
      ))}
    </dl>
  );
}

/* ======================================================================== */
/* Matchday                                                                  */
/* ======================================================================== */
function outcomeLabel(o?: Match["outcome"]) {
  return o === "W" ? "Won" : o === "L" ? "Lost" : o === "D" ? "Drawn" : "";
}

/** One upcoming fixture, set as a horizontal line on the ledger. */
function FixtureLine({ match }: { match: Match }) {
  const home = match.venue === "home";
  return (
    <li className="grid grid-cols-[4.5rem_1fr] items-center gap-x-6 gap-y-2 border-b border-white/12 py-6 sm:grid-cols-[7rem_1fr_auto]">
      <time dateTime={match.date} className="font-display leading-[0.9] font-bold [font-variation-settings:'wdth'_75,'opsz'_48]">
        <span className="block text-4xl">{formatMatchDate(match.date, { day: "numeric" })}</span>
        <span className="label text-fog">{formatMatchDate(match.date, { month: "short", weekday: "short" })}</span>
      </time>
      <p className="font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-none font-bold [font-variation-settings:'wdth'_75,'opsz'_48]">
        {home ? "Carrington" : match.opponent} <span className="voice font-normal text-fog">v</span> {home ? match.opponent : "Carrington"}
      </p>
      <p className="label col-start-2 text-fog sm:col-start-3 sm:text-right">{home ? "Home" : "Away"} · {match.kickoff ?? "KO tbc"}</p>
    </li>
  );
}

/**
 * The season ledger: confirmed fixtures if there are any, otherwise an
 * honest "to follow" state that points to the club's verified channels.
 */
export function SeasonLedger() {
  const fixtures = publishable(upcomingFixtures);
  if (fixtures.length) {
    return <ol className="border-t border-white/12">{fixtures.slice(0, 5).map((m) => <FixtureLine key={m.date + m.opponent} match={m} />)}</ol>;
  }
  const channels = [...fixtureSources.filter(isPublishable), ...socials.filter(isPublishable).map((s) => ({ label: `${s.label} ${s.handle}`, href: s.href, note: "Team news and match updates" }))];
  return (
    <div className="border-t border-white/12 pt-8">
      <p className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.9] font-bold [font-variation-settings:'wdth'_75,'opsz'_96]">
        2026/27 fixtures <span className="voice font-normal text-gold">to follow.</span>
      </p>
      <p className="mt-5 max-w-lg text-fog">
        Matches go up here as soon as the fixture secretary confirms them. We would rather show nothing than a date that changes. Until then, team news comes out at Wednesday training and on the club’s channels.
      </p>
      <ul className="mt-8 border-t border-white/12">
        {channels.map((c) => (
          <li key={c.href} className="border-b border-white/12">
            <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-6 py-4">
              <span>
                <span className="block font-semibold text-bone">{c.label}</span>
                <span className="text-sm text-fog">{c.note}</span>
              </span>
              <Arrow />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Results as a scoreboard: big tabular numbers, Carrington's score first. */
export function ResultsLedger({ limit, tone = "light" }: { limit?: number; tone?: "light" | "dark" }) {
  const list = limit ? resultsArchive.slice(0, limit) : resultsArchive;
  const line = tone === "dark" ? "border-white/12" : "border-midnight/15";
  const muted = tone === "dark" ? "text-fog" : "text-stone";
  return (
    <div>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">Carrington RUFC results, {archiveSeasonLabel} season, Carrington’s score first</caption>
        <thead className="sr-only">
          <tr><th scope="col">Date</th><th scope="col">Opponent</th><th scope="col">Result</th><th scope="col">Score</th></tr>
        </thead>
        <tbody>
          {list.map((m) => (
            <tr key={m.date + m.opponent} className={`border-b ${line} align-baseline first:border-t`}>
              <td className={`label w-[5.5rem] py-5 pr-4 whitespace-nowrap ${muted}`}>
                <time dateTime={m.date}>{formatMatchDate(m.date, { day: "numeric", month: "short" })}</time>
              </td>
              <th scope="row" className="py-5 pr-4 font-normal">
                <span className="block font-semibold">{m.opponent}</span>
                <span className={`text-sm ${muted}`}>{m.venue === "home" ? "Home" : "Away"}</span>
              </th>
              <td className="py-5 pr-4">
                <span className={`label ${m.outcome === "W" ? (tone === "dark" ? "text-gold" : "text-red-deep") : muted}`}>{outcomeLabel(m.outcome)}</span>
              </td>
              <td className="py-5 text-right">
                {m.score ? (
                  <span className="tabular font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-none font-bold [font-variation-settings:'wdth'_100,'opsz'_48]">
                    {m.score.carrington}<span className={`px-1.5 ${muted}`}>–</span>{m.score.opponent}
                  </span>
                ) : (
                  <span className={`text-sm ${muted}`}>{m.outcomeNote}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={`label mt-4 ${muted}`}>{resultsArchive[0]?.competition}, {archiveSeasonLabel}</p>
    </div>
  );
}

export function MatchdayFacts({ tone = "dark" }: { tone?: "light" | "dark" }) {
  const muted = tone === "dark" ? "text-fog" : "text-stone";
  return (
    <dl className="grid gap-6 sm:grid-cols-3">
      {[
        { label: "Matches", value: `${matchday.day.value}s`, fact: matchday.day },
        { label: "Kick-off", value: matchday.kickoff.value, fact: matchday.kickoff },
        { label: "Venue", value: matchday.venue.value, fact: matchday.venue },
      ].map((r) => (
        <Confirm key={r.label} fact={r.fact} as="div">
          <dt className={`label ${muted}`}>{r.label}</dt>
          <dd className="mt-2 text-lg leading-snug">{r.value}</dd>
        </Confirm>
      ))}
    </dl>
  );
}

/* ======================================================================== */
/* Stories                                                                   */
/* ======================================================================== */
export function StoryMeta({ article, tone = "light" }: { article: Article; tone?: "light" | "dark" }) {
  return (
    <p className={`label flex flex-wrap gap-x-3 ${tone === "dark" ? "text-fog" : "text-stone"}`}>
      <span className={tone === "dark" ? "text-gold" : "text-red-deep"}>{article.category}</span>
      <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
    </p>
  );
}

/**
 * Editorial story treatments. Use different sizes in one list so it reads
 * like a publication, not a card grid.
 */
export function Story({ article, size = "feature", headingLevel = 3, index }: {
  article: Article;
  size?: "lead" | "feature" | "line";
  headingLevel?: 2 | 3;
  index?: number;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const href = `/news/${article.slug}`;

  if (size === "line") {
    return (
      <Confirm fact={article} as="div">
        <article className="group relative grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-midnight/15 py-6 sm:grid-cols-[3.5rem_1fr_12rem] sm:items-baseline">
          <span className="label text-stone">{index !== undefined ? String(index).padStart(2, "0") : ""}</span>
          <H className="text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[0.98]">
            <Link href={href} className="after:absolute after:inset-0 group-hover:text-red-deep">{article.title}</Link>
          </H>
          <div className="col-start-2 mt-2 sm:col-start-3 sm:mt-0 sm:text-right"><StoryMeta article={article} /></div>
        </article>
      </Confirm>
    );
  }

  const lead = size === "lead";
  return (
    <Confirm fact={article} as="div" className="h-full">
      <article className="group relative flex h-full flex-col">
        {article.image ? (
          <div className={`relative overflow-hidden bg-navy ${lead ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/3]"}`} data-reveal="photo">
            <Photo name={article.image} sizes={lead ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 30vw, 100vw"} className="transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.04]" />
          </div>
        ) : null}
        <div className={lead ? "pt-7" : "pt-5"}>
          <StoryMeta article={article} />
          <H className={`mt-3 ${lead ? "text-title" : "text-heading"}`}>
            <Link href={href} className="after:absolute after:inset-0">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[var(--ease-out)] group-hover:bg-[length:100%_2px]">{article.title}</span>
            </Link>
          </H>
          {lead ? <p className="mt-5 max-w-xl text-lede text-stone">{article.summary}</p> : null}
        </div>
      </article>
    </Confirm>
  );
}

/* ======================================================================== */
/* Closing invitation                                                        */
/* ======================================================================== */
export function Closing({ title, children, photo = "duskCoach", action = { href: "/membership", label: "Find your place" }, secondary }: {
  title?: ReactNode[];
  children?: ReactNode;
  photo?: PhotoKey;
  action?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section aria-labelledby="closing" className="on-dark relative isolate overflow-hidden bg-midnight text-bone">
      <div className="frame grid gap-12 py-section lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 id="closing" className="text-display" data-reveal="">
            <Lines lines={title ?? ["Wednesday.", "Seven o’clock.", <span key="v" className="voice text-gold">Bring your boots.</span>]} />
          </h2>
          <div className="mt-8 max-w-lg text-lede text-fog" data-reveal="fade" style={{ "--d": "300ms" } as CSSProperties}>
            {children ?? <p>That is genuinely all it takes. New players, returners, volunteers and supporters: tell us you’re coming and someone will be looking out for you.</p>}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5" data-reveal="fade" style={{ "--d": "420ms" } as CSSProperties}>
            <ButtonLink href={action.href} variant="red-on-dark" className="min-w-64">{action.label}</ButtonLink>
            {secondary ? <TextLink href={secondary.href}>{secondary.label}</TextLink> : null}
          </div>
        </div>
        <Frame name={photo} sizes="(min-width: 1024px) 34vw, 100vw" slant="tr" slantScale={0.5} box="aspect-[4/5]" className="lg:col-span-4 lg:col-start-9" />
      </div>
    </section>
  );
}
