import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { training } from "@/content/club";
import { archiveSeasonLabel, formatMatchDate, resultsArchive, upcomingFixtures, type Match } from "@/content/fixtures";
import { formatArticleDate, type Article } from "@/content/news";
import type { PhotoKey } from "@/content/photos";
import { publishable } from "@/lib/verification";
import { Confirm } from "./Confirm";
import { ButtonLink, Chevron, Photo } from "./ui";

/* ------------------------------------------------------------------ */
/* Inner page hero: photo-led, with the diagonal cut and halves bar.   */
/* ------------------------------------------------------------------ */
export function PageHero({ title, intro, photo, crumbs }: {
  title: ReactNode;
  intro?: ReactNode;
  photo?: PhotoKey;
  crumbs?: { href: string; label: string }[];
}) {
  return (
    <section className="on-navy relative isolate overflow-hidden bg-navy pt-32 pb-20 text-white sm:pt-40 lg:pb-28">
      {photo ? (
        <div className="absolute inset-0 -z-10">
          <Photo name={photo} sizes="100vw" priority quality={70} className="opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/20" />
        </div>
      ) : null}
      <div className="frame">
        {crumbs ? (
          <nav aria-label="Breadcrumb" className="kicker mb-6 text-mist">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="hover:text-white hover:underline">Home</Link></li>
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex gap-2">
                  <span aria-hidden="true">/</span>
                  {i === crumbs.length - 1 ? <span aria-current="page" className="text-white">{c.label}</span> : <Link href={c.href} className="hover:text-white hover:underline">{c.label}</Link>}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <h1 className="max-w-5xl text-display uppercase">{title}</h1>
        {intro ? <div className="mt-6 max-w-2xl text-lede text-mist">{intro}</div> : null}
      </div>
      <div aria-hidden="true" className="halves absolute right-0 bottom-0 h-3 w-1/2 [--halves-angle:90deg]" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Training facts, reused on home, training and membership pages.      */
/* ------------------------------------------------------------------ */
export function TrainingFacts({ tone = "light", compact = false }: { tone?: "light" | "dark"; compact?: boolean }) {
  const muted = tone === "dark" ? "text-mist" : "text-slate";
  const rows = [
    { label: "When", value: `${training.day.value}s, ${training.time.value}`, fact: training.day },
    { label: "Where", value: `${training.venue.value}, ${training.postcode.value}`, fact: training.venue },
    { label: "Cost", value: training.cost.value, fact: training.cost },
    { label: "Bring", value: "Boots, a gum shield and something to drink", fact: { status: "verified" as const, source: "Standard RFU player kit guidance" } },
  ];
  return (
    <dl className={`grid gap-x-10 gap-y-6 ${compact ? "" : "sm:grid-cols-2"}`}>
      {rows.map((r) => (
        <Confirm key={r.label} fact={r.fact} as="div" className="border-t-2 border-current/15 pt-3">
          <dt className={`kicker ${muted}`}>{r.label}</dt>
          <dd className={`mt-1 font-display leading-none font-extrabold uppercase ${compact ? "text-2xl" : "text-3xl"}`}>{r.value}</dd>
        </Confirm>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------ */
/* Fixture board                                                        */
/* ------------------------------------------------------------------ */
export function FixtureRow({ match }: { match: Match }) {
  const home = match.venue === "home";
  return (
    <li className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-4 border-b border-white/12 py-4 last:border-0">
      <time dateTime={match.date} className="font-display text-xl leading-none font-bold uppercase text-gold">
        {formatMatchDate(match.date, { day: "numeric", month: "short" })}
      </time>
      <div>
        <p className="font-display text-2xl leading-none font-extrabold uppercase">
          {home ? "Carrington" : match.opponent}
          <span className="px-2 text-mist">v</span>
          {home ? match.opponent : "Carrington"}
        </p>
        <p className="mt-1 text-sm text-mist">{home ? "Home" : "Away"}. {match.competition}</p>
      </div>
      {match.score ? (
        <p className="text-right font-display text-3xl leading-none font-extrabold">
          <span className="sr-only">{match.outcome === "W" ? "Won" : match.outcome === "L" ? "Lost" : "Drew"} </span>
          {home ? `${match.score.carrington}–${match.score.opponent}` : `${match.score.opponent}–${match.score.carrington}`}
        </p>
      ) : match.outcomeNote ? (
        <p className="text-right text-sm text-mist">{match.outcomeNote}</p>
      ) : (
        <p className="text-right text-sm text-mist">{match.kickoff ?? "KO tbc"}</p>
      )}
    </li>
  );
}

export function FixtureBoard() {
  const fixtures = publishable(upcomingFixtures);
  return (
    <div className="on-navy relative bg-navy p-6 text-white sm:p-10">
      <div aria-hidden="true" className="halves absolute top-0 left-0 h-2 w-28 [--halves-angle:90deg]" />
      <h3 className="font-display text-3xl font-extrabold uppercase">Next up</h3>
      {fixtures.length ? (
        <ul className="mt-4">{fixtures.slice(0, 4).map((m) => <FixtureRow key={m.date + m.opponent} match={m} />)}</ul>
      ) : (
        <div className="mt-4 max-w-md">
          <p className="font-display text-4xl leading-none font-extrabold text-gold uppercase sm:text-5xl">2026/27 fixtures to follow</p>
          <p className="mt-4 text-mist">
            Fixtures go up here as soon as they’re confirmed. Until then, team news is shared at training and on the club’s social channels.
          </p>
        </div>
      )}
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/fixtures" variant="gold">Fixtures and results</ButtonLink>
        <ButtonLink href="/contact" variant="outline-light">Ask about a game</ButtonLink>
      </div>
    </div>
  );
}

export function ResultsArchive() {
  return (
    <div className="min-w-0">
      <h3 className="font-display text-3xl font-extrabold uppercase">Results archive, {archiveSeasonLabel}</h3>
      <p className="mt-2 text-slate">The most recent results the club has published online. Newer results will be added here.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-left">
          <caption className="sr-only">Carrington RUFC league results, {archiveSeasonLabel} season</caption>
          <thead>
            <tr className="kicker border-b-2 border-navy text-slate">
              <th scope="col" className="py-3 pr-4">Date</th>
              <th scope="col" className="py-3 pr-4">Opponent</th>
              <th scope="col" className="py-3 pr-4">Venue</th>
              <th scope="col" className="py-3 pr-4">Result</th>
              <th scope="col" className="py-3 text-right">Score</th>
            </tr>
          </thead>
          <tbody>
            {resultsArchive.map((m) => (
              <tr key={m.date + m.opponent} className="border-b border-navy/12">
                <td className="py-3.5 pr-4 whitespace-nowrap"><time dateTime={m.date}>{formatMatchDate(m.date, { day: "numeric", month: "short", year: "numeric" })}</time></td>
                <th scope="row" className="py-3.5 pr-4 font-semibold">{m.opponent}</th>
                <td className="py-3.5 pr-4">{m.venue === "home" ? "Home" : "Away"}</td>
                <td className="py-3.5 pr-4">
                  <span className={`inline-block min-w-16 px-2 py-0.5 text-center text-sm font-bold ${m.outcome === "W" ? "bg-gold text-navy" : "bg-chalk text-navy"}`}>
                    {m.outcome === "W" ? "Won" : m.outcome === "L" ? "Lost" : "Drew"}
                  </span>
                </td>
                <td className="py-3.5 text-right font-display text-2xl font-extrabold">
                  {m.score ? `${m.score.carrington}–${m.score.opponent}` : <span className="font-sans text-sm font-normal text-slate">{m.outcomeNote}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-slate">Scores shown Carrington first. {resultsArchive[0]?.competition}.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* News                                                                 */
/* ------------------------------------------------------------------ */
export function NewsCard({ article, size = "small", headingLevel = 3 }: { article: Article; size?: "lead" | "small"; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const lead = size === "lead";
  return (
    <Confirm fact={article} as="div" className="h-full">
      <article className="group relative flex h-full flex-col">
        {article.image ? (
          <div className={`relative overflow-hidden bg-navy ${lead ? "aspect-[16/10]" : "aspect-[3/2]"}`}>
            <Photo name={article.image} sizes={lead ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw"} className="transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
        ) : null}
        <div className={`flex flex-1 flex-col ${lead ? "pt-6" : "pt-4"}`}>
          <p className="kicker text-scarlet">
            {article.category}, <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
          </p>
          <H className={`mt-2 uppercase ${lead ? "text-title" : "text-heading"}`}>
            <Link href={`/news/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-3 group-hover:underline-offset-4">
              {article.title}
            </Link>
          </H>
          {lead ? <p className="mt-4 max-w-xl text-lede text-slate">{article.summary}</p> : <p className="mt-3 text-slate">{article.summary}</p>}
        </div>
      </article>
    </Confirm>
  );
}

/* ------------------------------------------------------------------ */
/* Closing call to action, used at the foot of most pages.              */
/* ------------------------------------------------------------------ */
export function JoinBand({ title = "Wednesday. 7pm. Bring your boots.", children }: { title?: string; children?: ReactNode }) {
  return (
    <section aria-labelledby="join-band" className="on-navy relative isolate overflow-hidden bg-scarlet text-white">
      <Image src="/brand/crest-mono.png" alt="" width={640} height={720} aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-40 -z-10 w-[34rem] max-w-none opacity-[0.12] mix-blend-luminosity sm:-right-10" />
      <div className="frame grid gap-10 py-section lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 id="join-band" className="text-display uppercase">{title}</h2>
          <div className="mt-6 max-w-xl text-lede text-white/90">
            {children ?? (
              <p>
                That’s all it takes to start. New players, returners, volunteers and supporters are all welcome at Carrington. Tell us you’re coming and we’ll look out for you.
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <ButtonLink href="/membership" variant="gold">Join the club</ButtonLink>
          <ButtonLink href="/volunteer" variant="outline-light">Volunteer with us</ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 font-display text-2xl font-extrabold uppercase">
      <span className="underline decoration-scarlet decoration-3 underline-offset-[6px] group-hover:decoration-navy">{children}</span>
      <Chevron className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
