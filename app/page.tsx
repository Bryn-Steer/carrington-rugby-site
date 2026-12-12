import Link from "next/link";
import type { CSSProperties } from "react";
import { Closing, ResultsLedger, SeasonLedger, Story } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { FindYourPlace } from "@/components/FindYourPlace";
import { Arrow, ButtonLink, Folio, Frame, Lines, Photo, TextLink } from "@/components/ui";
import { club, honours, matchday, officials, training } from "@/content/club";
import { articles } from "@/content/news";
import { affiliations, partners } from "@/content/sponsors";
import { pageMetadata } from "@/lib/seo";
import { isPublishable, publishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "Carrington RUFC | Rugby club in Carrington, Manchester",
  absoluteTitle: true,
  description:
    "Carrington RUFC, “The Pigs”, is a friendly grassroots rugby union club in Carrington, Greater Manchester. Beginners and returning players welcome. Train with us on Wednesday evenings.",
  path: "/",
});

export default function HomePage() {
  const stories = publishable(articles).sort((a, b) => b.date.localeCompare(a.date));
  const current = stories.filter((a) => a.category !== "From the archive");
  const archive = stories.filter((a) => a.category === "From the archive");
  const [lead, ...features] = current;
  const shownPartners = publishable(partners);
  const people = officials.filter(isPublishable);

  return (
    <>
      {/* ================================================================== */}
      {/* 01 · THE SPLIT                                                      */}
      {/* The hero is divided like the crest: a 17-degree line, photograph    */}
      {/* above, midnight below, and the headline straddling the two.         */}
      {/* ================================================================== */}
      <section aria-labelledby="hero-title" className="on-dark hero-in relative isolate min-h-[max(100svh,44rem)] overflow-hidden bg-midnight text-bone">
        <div aria-hidden="true" className="hero-split hero-split--gold absolute inset-0">
          <div className="absolute inset-0 bg-gold" data-hero="photo" />
        </div>
        <div className="hero-split absolute inset-0">
          <div className="absolute inset-0" data-hero="photo">
            <Photo name="huddle" sizes="(max-aspect-ratio: 1/1) 110vh, 100vw" priority quality={75} focus="50% 62%" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,19,34,0.55)_0%,rgba(11,19,34,0)_26%,rgba(11,19,34,0)_55%,rgba(11,19,34,0.78)_100%)]" />
          </div>
        </div>

        <div className="frame relative flex min-h-[max(100svh,44rem)] flex-col justify-end pt-28 pb-8 sm:pb-10">
          {/* Headline and supporting copy share one grid cell on desktop: the copy
              sits in the open midnight beside "More than", the action beside
              the end of the second line. */}
          <div className="grid gap-y-8 lg:grid-cols-12">
            <h1 id="hero-title" className="text-colossal lg:col-span-12 lg:col-start-1 lg:row-start-1">
              <Lines lines={["More than", <span key="v" className="voice text-bone">eighty minutes.</span>]} />
            </h1>
            <p className="max-w-sm text-lede text-fog lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-start lg:pt-[1.5vw]" data-hero="fade">
              Grassroots rugby union in Carrington since {club.founded}. Never played, stopped years ago or play every week: there’s a place for you here.
            </p>
            <div className="lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:self-end lg:pb-[1.2vw]" data-hero="fade" style={{ "--i": 1 } as CSSProperties}>
              <ButtonLink href="#find-your-place" variant="red-on-dark" className="w-full">Find your place</ButtonLink>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5" data-hero="fade" style={{ "--i": 3 } as CSSProperties}>
            <Confirm fact={training.venue} as="div" className="label text-fog">
              Training · {training.day.value}s {training.time.value} · {training.venue.value}
            </Confirm>
            <p className="label hidden text-fog-2 sm:block">Carrington RUFC · Est. {club.founded} · Trafford</p>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 02 · THE CLUB: an editorial statement, deliberately still            */}
      {/* ================================================================== */}
      <section aria-labelledby="club-statement" className="bg-paper py-section">
        <div className="frame">
          <Folio n="01">The club</Folio>
          <h2 id="club-statement" className="mt-10 max-w-[32ch] text-[clamp(2.2rem,4.8vw,5.2rem)] leading-[0.94] tracking-[-0.03em]">
            The rugby lasts eighty minutes. <span className="voice text-red-deep">The rest of it</span>, the Wednesday nights, the lifts to away games, the people who notice when you’re missing, is why people stay.
          </h2>

          <div className="mt-16 grid gap-10 sm:mt-24 lg:grid-cols-12 lg:gap-8">
            <Frame name="duskCoach" sizes="(min-width: 1024px) 30vw, 100vw" box="aspect-[4/5]" className="lg:col-span-4" slant="tr" slantScale={0.35} caption="Wednesday evening. The cones go out before seven." />
            <div className="flex flex-col justify-between gap-10 lg:col-span-7 lg:col-start-6">
              <Frame name="squadLine" sizes="(min-width: 1024px) 55vw, 100vw" box="aspect-[16/9]" delay={150} caption="After the final whistle." />
              <div className="grid gap-8 sm:grid-cols-2">
                <p className="text-stone">
                  Founded in {club.founded} as {club.foundedAs}, the works team of the Shell site. The club has lost its ground, changed its name and nearly folded. It is still here because its people would not let it go.
                </p>
                <div className="flex flex-col items-start gap-4 sm:pt-1">
                  <TextLink href="/about">About the club</TextLink>
                  <TextLink href="/history">The story since {club.founded}</TextLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 03 · MATCHDAY                                                        */}
      {/* ================================================================== */}
      <section aria-labelledby="matchday" className="on-dark bg-midnight py-section text-bone">
        <div className="frame grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Folio n="02" tone="dark">Matchday</Folio>
            <h2 id="matchday" className="mt-10 text-title" data-reveal="">
              <Lines lines={["Saturdays are", <span key="v" className="voice text-gold">for the Pigs.</span>]} />
            </h2>
            <Confirm fact={matchday.kickoff} as="div" className="mt-8 block max-w-sm text-fog">
              <p>League rugby on {matchday.day.value}s through the season, kick-off {matchday.kickoff.value.toLowerCase()}. Come and play, or come and shout.</p>
            </Confirm>

            {honours.map((h) => (
              <div key={h.season} className="mt-14 border-t border-white/12 pt-6" data-reveal="fade">
                <p className="label text-fog-2">Honours</p>
                <p className="mt-3 font-display text-[clamp(3.4rem,6vw,5.5rem)] leading-[0.85] font-bold text-gold tabular [font-variation-settings:'wdth'_100,'opsz'_96]">{h.season}</p>
                <p className="voice mt-2 text-2xl text-bone">{h.title}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <SeasonLedger />
            <div className="mt-16">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="label text-fog [font-variation-settings:normal]">Last published results</h3>
                <TextLink href="/fixtures" className="text-[0.95rem]">All fixtures and results</TextLink>
              </div>
              <div className="mt-5"><ResultsLedger tone="dark" limit={4} /></div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 04 · THE PEOPLE: a documentary sequence                              */}
      {/* ================================================================== */}
      <section aria-labelledby="people" className="overflow-hidden bg-paper py-section">
        <div className="frame">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Folio n="03">The people</Folio>
              <h2 id="people" className="mt-10 text-title" data-reveal="">
                <Lines lines={["Built by the people", <span key="v" className="voice text-red-deep">who turn up.</span>]} />
              </h2>
            </div>
            <p className="max-w-md text-stone lg:col-span-4 lg:col-start-9" data-reveal="fade">
              Players, coaches, whoever brings the cones, the people on the touchline. Carrington is run entirely by volunteers, and everyone who comes through the gate shapes it.
            </p>
          </div>

          {/* Asymmetric documentary grid: different sizes, offset rhythm */}
          <div className="mt-16 grid grid-cols-6 gap-x-4 gap-y-10 sm:mt-20 lg:grid-cols-12 lg:gap-x-6">
            <Frame name="lineoutDetail" sizes="(min-width: 1024px) 26vw, 60vw" box="aspect-[4/5]" className="col-span-4 lg:col-span-3" caption="Lineout, winter." />
            <Frame name="socialGroup" sizes="(min-width: 1024px) 50vw, 100vw" box="aspect-[16/10]" className="col-span-6 lg:col-span-6 lg:mt-24" delay={120} caption="Away days are part of it." />
            <Frame name="bootsDetail" sizes="(min-width: 1024px) 24vw, 50vw" box="aspect-[3/4]" className="col-span-3 col-start-4 -mt-24 sm:mt-0 lg:col-span-3 lg:col-start-auto lg:mt-48" delay={220} focus="38% 60%" caption="Red socks, every week." />
            <Frame name="summerSocial" sizes="(min-width: 1024px) 34vw, 70vw" box="aspect-[3/2]" className="col-span-5 lg:col-span-4 lg:col-start-2 lg:-mt-20" caption="Summer socials." />
            <div className="col-span-6 flex flex-col justify-end lg:col-span-5 lg:col-start-7" data-reveal="fade">
              {people.length ? (
                <dl className="border-t border-midnight/15">
                  {people.map((o) => (
                    <Confirm key={o.role} fact={o} as="div" className="flex items-baseline justify-between gap-6 border-b border-midnight/15 py-4">
                      <dt className="label text-stone">{o.role}</dt>
                      <dd className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-none font-bold [font-variation-settings:'wdth'_75,'opsz'_48]">{o.name}</dd>
                    </Confirm>
                  ))}
                </dl>
              ) : null}
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
                <TextLink href="/community">Club life</TextLink>
                <TextLink href="/volunteer">Lend a hand</TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 05 · FIND YOUR PLACE                                                 */}
      {/* ================================================================== */}
      <section id="find-your-place" aria-labelledby="fyp-title" className="scroll-mt-16 border-t border-midnight/10 bg-paper-2 py-section">
        <div className="frame">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Folio n="04">Your way in</Folio>
              <h2 id="fyp-title" className="mt-10 text-title" data-reveal="">
                <Lines lines={["Find your place", <span key="v" className="voice text-red-deep">at Carrington.</span>]} />
              </h2>
            </div>
            <p className="max-w-md text-stone lg:col-span-4 lg:col-start-9" data-reveal="fade">
              Everyone’s first step is a little different. Tell us where you’re starting from and we’ll tell you exactly what happens next.
            </p>
          </div>
          <div className="mt-14 sm:mt-20">
            <FindYourPlace />
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 06 · STORIES                                                         */}
      {/* ================================================================== */}
      <section aria-labelledby="stories" className="bg-paper py-section">
        <div className="frame">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Folio n="05">Stories from the club</Folio>
              <h2 id="stories" className="mt-10 text-title" data-reveal="">
                <Lines lines={["From the touchline."]} />
              </h2>
            </div>
            <TextLink href="/news">Every story</TextLink>
          </div>

          <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-10">
            {lead ? <div className="lg:col-span-7"><Story article={lead} size="lead" /></div> : null}
            <div className="grid content-start gap-12 sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
              {features.slice(0, 2).map((a) => <Story key={a.slug} article={a} />)}
            </div>
          </div>

          {archive.length ? (
            <div className="mt-20 grid gap-6 lg:grid-cols-12">
              <h3 className="label text-stone lg:col-span-3 [font-variation-settings:normal]">From the archive</h3>
              <div className="lg:col-span-9">
                {archive.map((a, i) => <Story key={a.slug} article={a} size="line" index={i + 1} />)}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* ================================================================== */}
      {/* 07 · PARTNERS                                                        */}
      {/* ================================================================== */}
      <section aria-labelledby="partners" className="border-t border-midnight/10 bg-paper py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Folio n="06">Partners</Folio>
            <h2 id="partners" className="mt-10 text-title" data-reveal="">
              <Lines lines={["Your name on", <span key="v" className="voice text-red-deep">the red and gold.</span>]} />
            </h2>
            <p className="mt-8 max-w-md text-stone">
              Local businesses keep grassroots rugby going. In return, Carrington puts you in front of players, families and visiting clubs from across Trafford, every week of the season.
            </p>
            <div className="mt-10"><ButtonLink href="/sponsors" variant="dark">Partner with the Pigs</ButtonLink></div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {shownPartners.length ? (
              <div className="mb-12">
                <h3 className="label text-stone [font-variation-settings:normal]">With thanks to</h3>
                <ul className="mt-4 border-t border-midnight/15">
                  {shownPartners.map((p) => (
                    <Confirm key={p.name} fact={p} as="li" className="flex items-baseline justify-between gap-6 border-b border-midnight/15 py-5">
                      <span className="font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-none font-bold [font-variation-settings:'wdth'_75,'opsz'_48]">{p.name}</span>
                      <span className="label text-stone">{p.role}</span>
                    </Confirm>
                  ))}
                </ul>
              </div>
            ) : null}
            <h3 className="label text-stone [font-variation-settings:normal]">Ways to partner</h3>
            <ol className="mt-4 border-t border-midnight/15">
              {["Shirt sponsorship", "Matchday and pitch side", "Digital and social", "Kit, equipment and events"].map((o, i) => (
                <li key={o} className="border-b border-midnight/15">
                  <Link href="/sponsors" className="group flex items-center gap-6 py-5">
                    <span className="label text-red-deep">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-lg font-semibold transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1.5">{o}</span>
                    <Arrow className="w-4" />
                  </Link>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-stone">
              Affiliated to {affiliations.map((a, i) => (
                <span key={a.name}>{i ? " and " : ""}<a href={a.href} className="link" target="_blank" rel="noopener noreferrer">{a.name}<span className="sr-only"> (opens in a new tab)</span></a></span>
              ))}.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 08 · CLOSING INVITATION                                              */}
      {/* ================================================================== */}
      <Closing photo="duskPlayer" secondary={{ href: "/training", label: "What happens on a first night" }} action={{ href: "/membership", label: "Join the club" }} />
    </>
  );
}
