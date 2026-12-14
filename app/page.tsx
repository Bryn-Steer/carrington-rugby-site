import Link from "next/link";
import type { CSSProperties } from "react";
import { leagueStanding, Rows, SeasonFixtures, StoryCard } from "@/components/blocks";
import { Chapter, CrestBadge, CrestWatermark, Marquee } from "@/components/brand";
import { Confirm } from "@/components/Confirm";
import { FindYourPlace } from "@/components/FindYourPlace";
import { Arrow, ButtonLink, Lines, Photo, Picture, TextLink } from "@/components/ui";
import { club, honours, matchday, pathways, traditions, training } from "@/content/club";
import { formatMatchDate, homeGround, league, leagueTable, results, ukToday, venueLabel } from "@/content/fixtures";
import { articles } from "@/content/news";
import { affiliations, partners } from "@/content/sponsors";
import { pageMetadata } from "@/lib/seo";
import { publishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "Carrington RUFC | Rugby club in Carrington, Manchester",
  absoluteTitle: true,
  description:
    "Carrington RUFC, “The Pigs”, is a friendly grassroots rugby union club in Carrington, Greater Manchester. Beginners and returning players welcome. Train with us on Wednesday evenings.",
  path: "/",
});

/** Rebuild at most hourly, so "next up" and the latest result roll over by themselves. */
export const revalidate = 3600;

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/** Key moments from the club's own published history (see /history). */
const heritage = [
  { when: String(club.founded), title: "Shell Carrington RUFC", body: "Founded at the Shell works social club." },
  { when: "Two seasons away", title: "Guests of Ashton-on-Mersey", body: "Their derby rivals gave them a home when the ground was sold." },
  { when: "Home again", title: "Manchester Road and The Windmill", body: "A pitch of their own, and a pub opposite that became the club’s spiritual home." },
  { when: "2015/16", title: "League winners", body: "Division 4 East champions." },
];

export default function HomePage() {
  const stories = publishable(articles)
    .filter((a) => a.category !== "From the archive")
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  const shownPartners = publishable(partners);
  const today = ukToday();
  const latest = results().slice(0, 4);
  const standing = leagueStanding();

  return (
    <>
      {/* 01 · This is Carrington */}
      <section className="hero-in on-dark relative isolate flex min-h-[max(640px,100svh)] flex-col overflow-hidden bg-night text-white" style={{ "--hero-delay": "620ms" } as CSSProperties}>
        <div className="hero-parallax absolute inset-0 -z-20">
          <div className="absolute inset-0" data-hero="photo">
            <Photo name="huddle" bleed="max(640px, 100svh)" priority quality={80} focus="50% 42%" />
          </div>
        </div>
        {/* Light, not a blanket: the shirts stay bright, the type stays readable */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(18_12_13/0.92)_0%,rgb(18_12_13/0.55)_30%,rgb(18_12_13/0)_58%),linear-gradient(to_bottom,rgb(18_12_13/0.55)_0%,rgb(18_12_13/0)_22%)]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(65%_55%_at_0%_100%,rgb(200_9_12/0.55),transparent_72%)]" />
        {/* Opening wash in club scarlet */}
        <div aria-hidden="true" data-hero="wash" className="pointer-events-none absolute inset-0 z-30 hidden bg-red [.motion_&]:block" />

        <div className="hero-lift frame mt-auto pt-[calc(var(--header-h)+4rem)] pb-8 sm:pb-10">
          <p className="eyebrow" data-hero="fade">Rugby union in Carrington</p>
          <h1 className="mt-3 text-[clamp(6.4rem,1rem+14.5vw,15.5rem)] leading-[0.8] font-extrabold tracking-[-0.01em] uppercase [font-stretch:62%]">
            <span className="sr-only">Carrington RUFC: </span>
            <Lines lines={[<>The <span className="text-gold">Pigs.</span></>]} />
          </h1>
          <span aria-hidden="true" data-hero="rule" className="mt-5 block h-[3px] w-full bg-[linear-gradient(90deg,var(--color-red)_0_12%,var(--color-gold)_12%_24%,rgb(255_255_255/0.22)_24%)]" />
          <div className="mt-6 grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-5">
              <p className="text-statement" data-hero="fade" style={i(1)}>More than eighty minutes.</p>
              <p className="mt-3 max-w-md text-white/85" data-hero="fade" style={i(2)}>
                A friendly grassroots club in Trafford. Never played, stopped years ago or play every week: there’s a place for you in the red and gold.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4" data-hero="fade" style={i(3)}>
              <ButtonLink href="/membership" variant="gold">Join the Pigs</ButtonLink>
              <ButtonLink href="/training" variant="glass" arrow={false}>Come to training</ButtonLink>
            </div>
            <div className="hidden lg:col-span-3 lg:flex lg:items-end lg:justify-end lg:gap-6">
              <dl className="space-y-4 text-right" data-hero="fade" style={i(4)}>
                <Confirm fact={training.day} as="div">
                  <dt className="text-[0.6875rem] font-bold tracking-[0.16em] text-gold uppercase">Training</dt>
                  <dd className="mt-1 text-[1.35rem] leading-none font-extrabold uppercase [font-stretch:66%]">{training.day.value}s · {training.time.value.split(" – ")[0]}</dd>
                </Confirm>
                <Confirm fact={matchday.day} as="div">
                  <dt className="text-[0.6875rem] font-bold tracking-[0.16em] text-gold uppercase">Matchday</dt>
                  <dd className="mt-1 text-[1.35rem] leading-none font-extrabold uppercase [font-stretch:66%]">{matchday.day.value}s</dd>
                </Confirm>
              </dl>
            </div>
          </div>
        </div>
        {/* The crest badge, turning slowly at the top right of the stage */}
        <div className="pointer-events-none absolute top-[calc(var(--header-h)+2.5rem)] right-[var(--gutter)] hidden text-white xl:block" data-hero="badge">
          <CrestBadge size={150} />
        </div>
      </section>

      <Marquee words={["Carrington", "The Pigs", `Est. ${club.founded}`, "Red and gold", "One club", "All welcome"]} />

      {/* 02 · Matchday */}
      <section aria-labelledby="matchday-title" className="on-dark bg-night-glow grain mask-in text-white">
        <div className="frame section">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Chapter n="02" className="text-white/70">Matchday</Chapter>
              <h2 id="matchday-title" className="mt-6 text-display" data-reveal="lines">
                <Lines lines={["Saturdays", <span key="r" className="text-gold">are for rugby.</span>]} />
              </h2>
            </div>
            <div className="max-w-sm" data-reveal="" style={i(2)}>
              <Confirm fact={matchday.venue} as="div">
                <p className="text-mist">League rugby in {league.name}, with home games at {homeGround.name}. Come and play, or bring a flask and support.</p>
              </Confirm>
              <div className="mt-6"><ButtonLink href="/fixtures" variant="white">Fixtures and results</ButtonLink></div>
            </div>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Next up */}
            <div className="lg:col-span-5" data-reveal="">
              <div className="rounded-[var(--radius-lg)] border border-gold/40 bg-white/[0.04] p-6 sm:p-8">
                <p className="text-[0.75rem] font-bold tracking-[0.16em] text-gold uppercase">Next up</p>
                <div className="mt-5"><SeasonFixtures limit={3} today={today} /></div>
              </div>
            </div>

            {/* Latest results as a scoreboard */}
            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between gap-4" data-reveal="">
                <p className="text-[0.75rem] font-bold tracking-[0.16em] text-gold uppercase">Latest results</p>
                <p className="text-small text-mist">{league.season}</p>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {latest.map((m, n) => (
                  <li key={m.date + m.opponent} className="group relative overflow-hidden rounded-[var(--radius-md)] bg-white/[0.05] p-5 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/[0.08] sm:p-6" data-reveal="" style={i(n)}>
                    <div className="flex items-center justify-between text-[0.75rem] font-bold tracking-[0.12em] text-mist uppercase">
                      <time dateTime={m.date}>{formatMatchDate(m.date, { day: "numeric", month: "short", year: "numeric" })}</time>
                      <span className={`rounded-full px-2.5 py-1 ${m.outcome === "W" ? "bg-gold text-ink" : "bg-white/10 text-mist"}`}>{m.outcome === "W" ? "Won" : m.outcome === "L" ? "Lost" : "Drawn"}</span>
                    </div>
                    {m.score ? (
                      <p className="mt-5 flex items-baseline gap-2 text-[clamp(3rem,2rem+3vw,4.25rem)] leading-[0.85] font-extrabold [font-stretch:62%]" aria-hidden="true">
                        <span className={`tabular ${m.outcome === "W" ? "text-gold" : ""}`} data-count={m.score.carrington}>{m.score.carrington}</span>
                        <span className="text-white/30">–</span>
                        <span className="tabular text-white/80" data-count={m.score.opponent}>{m.score.opponent}</span>
                      </p>
                    ) : (
                      <p className={`mt-5 text-[clamp(3rem,2rem+3vw,4.25rem)] leading-[0.85] font-extrabold uppercase [font-stretch:62%] ${m.outcome === "W" ? "text-gold" : ""}`}>{m.outcomeNote}</p>
                    )}
                    {m.score ? <p className="sr-only">Score: Carrington {m.score.carrington}, {m.opponent} {m.score.opponent}.</p> : null}
                    <p className="mt-3 font-semibold">Carrington v {m.opponent}</p>
                    <p className="text-small text-mist">{venueLabel(m)}</p>
                  </li>
                ))}
              </ul>
              {standing ? (
                <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-mist" data-reveal="">
                  <span className="rounded-full bg-gold px-2.5 py-1 text-[0.6875rem] font-bold tracking-[0.12em] text-ink uppercase">League</span>
                  <span>
                    {standing.label}, {standing.points} points from {standing.played} games
                    <span className="text-white/50"> · table as of {formatMatchDate(leagueTable.asOf, { day: "numeric", month: "short" })}</span>
                  </span>
                </p>
              ) : null}
              {publishable(honours).map((h) => (
                <p key={h.season} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-mist" data-reveal="">
                  <span className="rounded-full bg-gold px-2.5 py-1 text-[0.6875rem] font-bold tracking-[0.12em] text-ink uppercase">Honours</span>
                  <span>{h.season}: {h.title}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Meet the Pigs */}
      <section aria-labelledby="club-title" className="section overflow-hidden">
        <div className="frame">
          <Chapter n="03" className="text-muted">Meet the Pigs</Chapter>
          <h2 id="club-title" className="mt-6 text-display" data-reveal="" aria-label="One club. One squad. All welcome.">
            One club.{" "}
            <span aria-hidden="true" className="relative inline-block h-[0.72em] w-[1.5em] -translate-y-[0.04em] overflow-hidden rounded-full align-middle">
              <Photo name="carry" sizes="240px" box="aspect-[25/12]" focus="50% 30%" />
            </span>{" "}
            One squad.{" "}
            <span className="whitespace-nowrap text-red">All welcome.</span>{" "}
            <span aria-hidden="true" className="relative inline-block h-[0.72em] w-[1.5em] -translate-y-[0.04em] overflow-hidden rounded-full align-middle">
              <Photo name="tackle" sizes="240px" box="aspect-[25/12]" focus="45% 30%" />
            </span>
          </h2>

          <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-8">
            <Picture name="duskCoach" sizes="(min-width: 1024px) 38vw, 100vw" ratio="aspect-[4/5]" focus="50% 40%" className="parallax lg:col-span-5" />
            <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
              <p className="text-statement" data-reveal="">
                Beginners, returners and regulars train together on {training.day.value} nights and play together on {matchday.day.value}s.
              </p>
              <p className="mt-6 max-w-xl text-muted" data-reveal="" style={i(1)}>
                Founded in {club.founded} as {club.foundedAs}, the club has lost its ground, changed its name and nearly folded. It is still here because its people would not let it go.
              </p>
              <dl className="mt-10 grid gap-x-8 sm:grid-cols-3">
                {[
                  { t: "Everyone plays", d: "No trials and no minimum standard." },
                  { t: "One squad", d: "Everyone trains together on Wednesdays." },
                  { t: "Run by volunteers", d: "Every coach and helper gives their time." },
                ].map((v, n) => (
                  <div key={v.t} className="border-t-[3px] border-red pt-5 pb-4" data-reveal="" style={i(n + 2)}>
                    <dt className="text-[1.5rem] leading-none font-extrabold uppercase [font-stretch:66%]">{v.t}</dt>
                    <dd className="mt-2 text-small text-muted">{v.d}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3" data-reveal="" style={i(5)}>
                <TextLink href="/about">About the club</TextLink>
                <TextLink href="/teams">The squad</TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 · Our colours. Our club. */}
      <section aria-labelledby="heritage-title" className="on-red bg-red-glow grain mask-in relative overflow-hidden text-white">
        <CrestWatermark className="top-[6%] -right-[18%] sm:-right-[8%]" size="min(90vw, 820px)" opacity={0.1} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[8%] overflow-hidden select-none">
          <p className="drift outline-text text-center text-[clamp(9rem,4rem+30vw,34rem)] leading-[0.8] font-extrabold whitespace-nowrap text-gold/45 [font-stretch:62%]">
            {club.founded}
          </p>
        </div>
        <div className="frame section">
          <Chapter n="04" className="text-white">Our colours. Our club.</Chapter>
          <h2 id="heritage-title" className="mt-6 text-display" data-reveal="lines">
            <Lines lines={["Red.", <span key="g" className="text-gold">Gold.</span>, "Carrington."]} />
          </h2>
          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="text-lead text-white/90" data-reveal="">
                The club started life at the Shell works in {club.founded}. It has survived losing its ground, a change of name and a spell out of the league, every time because its people refused to let it go.
              </p>
              <Picture name="squadLineMono" sizes="(min-width: 1024px) 38vw, 100vw" ratio="aspect-[16/10]" className="mt-10" caption={<span className="text-white/75">The Pigs, arm in arm after a match.</span>} />
              <div className="mt-8" data-reveal="">
                <ButtonLink href="/history" variant="white">Read the club’s story</ButtonLink>
              </div>
            </div>
            <ol className="lg:col-span-6 lg:col-start-7">
              {heritage.map((h, n) => (
                <li key={h.title} className="grid grid-cols-[7.5rem_1fr] gap-6 border-t border-white/25 py-6 sm:grid-cols-[10rem_1fr]" data-reveal="" style={i(n)}>
                  <p className="text-[1.7rem] leading-none font-extrabold text-gold uppercase [font-stretch:62%] sm:text-[2.1rem]">{h.when}</p>
                  <div>
                    <h3 className="text-h3">{h.title}</h3>
                    <p className="mt-1.5 text-small text-white/80">{h.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 05 · Find your place */}
      <section id="find-your-place" aria-labelledby="join-title" className="section scroll-mt-16">
        <div className="frame grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Chapter n="05" className="text-muted">Find your place</Chapter>
            <h2 id="join-title" className="mt-6 text-h1" data-reveal="lines">
              <Lines lines={["Where do", "you fit", <span key="r" className="text-red">in?</span>]} />
            </h2>
            <p className="mt-6 max-w-md text-lead text-muted" data-reveal="" style={i(2)}>
              No trials. No minimum standard. Tell us where you’re starting from and we’ll show you the first step.
            </p>
            <div className="mt-10" data-reveal="" style={i(3)}>
              <Rows items={pathways.map((p) => ({ title: p.title, text: p.body, href: "/membership" }))} />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-4" data-reveal="" style={i(1)}>
            <FindYourPlace />
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { k: "When", v: `${training.day.value}s`, fact: training.day },
                { k: "Time", v: training.time.value.split(" – ")[0], fact: training.time },
                { k: "Cost", v: "Free to try", fact: training.cost },
                { k: "Bring", v: "Boots", fact: undefined },
              ].map((f) => (
                <Confirm key={f.k} fact={f.fact ?? { status: "verified", source: "Standard guidance" }} as="div" className="rounded-[var(--radius-md)] bg-sand px-4 py-4">
                  <p className="text-[0.6875rem] font-bold tracking-[0.14em] text-red-deep uppercase">{f.k}</p>
                  <p className="mt-1 text-[1.35rem] leading-none font-extrabold uppercase [font-stretch:66%]">{f.v}</p>
                </Confirm>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 · Life at Carrington */}
      <section aria-labelledby="life-title" className="on-dark bg-night-glow grain mask-in overflow-hidden text-white">
        <div className="frame section">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <Chapter n="06" className="text-white/70">Life at Carrington</Chapter>
              <h2 id="life-title" className="mt-6 text-display" data-reveal="lines">
                <Lines lines={["Come for", "the rugby.", <span key="g" className="text-gold">Stay for</span>, <span key="g2" className="text-gold">the people.</span>]} />
              </h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-9" data-reveal="" style={i(2)}>
              <p className="text-mist">Away days, summer socials, the Christmas night out and the end-of-season Unders v Overs. The friendships outlast the bruises.</p>
              <div className="mt-6"><TextLink href="/community">Club life and community</TextLink></div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-6 gap-3 sm:gap-4 lg:grid-cols-12">
            <Picture name="socialGroup" sizes="(min-width: 1024px) 58vw, 100vw" ratio="aspect-[16/10]" className="parallax-soft col-span-6 lg:col-span-7" zoom caption={<span className="text-mist">Players and supporters on a summer afternoon.</span>} />
            <div className="col-span-6 grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5 lg:grid-cols-1">
              <Picture name="lineout" sizes="(min-width: 1024px) 40vw, 50vw" ratio="aspect-[4/3] lg:aspect-[16/9]" className="parallax-soft" delay={100} />
              <Picture name="summerSocial" sizes="(min-width: 1024px) 40vw, 50vw" ratio="aspect-[4/3] lg:aspect-[16/9]" className="parallax-soft" delay={200} />
            </div>
          </div>

          <ul className="mt-14 grid gap-x-8 md:grid-cols-3">
            {traditions.map((t, n) => (
              <li key={t.title} className="border-t border-line-dark py-6" data-reveal="" style={i(n)}>
                <p className="text-[0.75rem] font-bold tracking-[0.14em] text-gold uppercase">{t.when}</p>
                <h3 className="mt-2 text-[1.9rem] leading-none font-extrabold uppercase [font-stretch:64%]">{t.title}</h3>
                <p className="mt-3 text-small text-mist">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 07 · From the touchline */}
      {stories.length ? (
        <section aria-labelledby="news-title" className="section">
          <div className="frame">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Chapter n="07" className="text-muted">From the touchline</Chapter>
                <h2 id="news-title" className="mt-6 text-display" data-reveal="lines">
                  <Lines lines={["Club", <span key="r" className="text-red">news.</span>]} />
                </h2>
              </div>
              <div data-reveal="" style={i(1)}><ButtonLink href="/news" variant="outline">All news</ButtonLink></div>
            </div>
            <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {stories.map((a, n) => <StoryCard key={a.slug} article={a} index={n} />)}
            </div>
          </div>
        </section>
      ) : null}

      {/* Partners */}
      <section aria-labelledby="partners-title" className="pb-[var(--section)]">
        <div className="frame">
          <div className="grid gap-10 rounded-[var(--radius-lg)] bg-sand p-8 sm:p-12 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-5">
              <p className="eyebrow">Partners</p>
              <h2 id="partners-title" className="mt-5 text-h2" data-reveal="">Back the Pigs.</h2>
              <p className="mt-4 max-w-md text-muted">
                Local businesses keep grassroots rugby going. Put your name on the red and gold, in front of players, families and visiting clubs.
              </p>
              <div className="mt-7"><ButtonLink href="/sponsors" variant="ink">Partner with the club</ButtonLink></div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              {shownPartners.length ? (
                <ul className="flex flex-wrap gap-x-8 gap-y-3">
                  {shownPartners.map((p) => (
                    <Confirm key={p.name} fact={p} as="li">
                      <span className="text-[1.9rem] leading-none font-extrabold uppercase [font-stretch:64%]">{p.name}</span>
                    </Confirm>
                  ))}
                </ul>
              ) : null}
              <p className={`${shownPartners.length ? "mt-8" : ""} text-small text-muted`}>
                Affiliated to{" "}
                {affiliations.map((a, n) => (
                  <span key={a.name}>
                    <a href={a.href} className="link font-semibold text-ink" target="_blank" rel="noopener noreferrer">{a.name}<span className="sr-only"> (opens in a new tab)</span></a>
                    {n < affiliations.length - 1 ? " and " : "."}
                  </span>
                ))}
              </p>
              <Link href="/sponsors#enquire" className="group mt-6 inline-flex items-center gap-2 text-small font-semibold">
                <span className="link">Talk to us about sponsorship</span> <Arrow className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
