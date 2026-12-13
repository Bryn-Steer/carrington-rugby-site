import Link from "next/link";
import type { CSSProperties } from "react";
import { FactGrid, ResultsTable, Rows, SeasonFixtures, StoryCard, trainingFacts } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { FindYourPlace } from "@/components/FindYourPlace";
import { Arrow, ButtonLink, Eyebrow, Lines, Photo, Picture, SectionHead, TextLink } from "@/components/ui";
import { club, honours, matchday, pathways, training } from "@/content/club";
import { articles } from "@/content/news";
import { affiliations, partnerOptions, partners } from "@/content/sponsors";
import { pageMetadata } from "@/lib/seo";
import { publishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "Carrington RUFC | Rugby club in Carrington, Manchester",
  absoluteTitle: true,
  description:
    "Carrington RUFC, “The Pigs”, is a friendly grassroots rugby union club in Carrington, Greater Manchester. Beginners and returning players welcome. Train with us on Wednesday evenings.",
  path: "/",
});

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function HomePage() {
  const stories = publishable(articles)
    .filter((a) => a.category !== "From the archive")
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  const shownPartners = publishable(partners);

  return (
    <>
      {/* Hero */}
      <section className="hero-in">
        <div className="panel on-dark h-[clamp(560px,calc(100svh-var(--header-h)-var(--inset)),900px)] bg-navy text-white">
          <div className="absolute inset-0 -z-10" data-hero="photo">
            <Photo name="huddle" sizes="(max-aspect-ratio: 1/1) 180vh, 100vw" priority focus="50% 55%" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(13_22_38/0.88)_0%,rgb(13_22_38/0.55)_38%,rgb(13_22_38/0.08)_72%,rgb(13_22_38/0.2)_100%)]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-[linear-gradient(to_right,rgb(13_22_38/0.45),transparent_60%)] lg:block" />

          <div className="frame flex h-full flex-col justify-end pb-6 sm:pb-8 lg:pb-10">
            <div className="max-w-3xl">
              <p className="eyebrow" data-hero="fade">Rugby union in Carrington since {club.founded}</p>
              <h1 className="mt-5 text-display">
                <Lines lines={["More than", "eighty minutes."]} />
              </h1>
              <p className="mt-6 max-w-lg text-lead text-white/85" data-hero="fade" style={i(1)}>
                A friendly grassroots club in Trafford. Never played, stopped years ago or play every week: there’s a place for you here.
              </p>
              <div className="mt-8 flex flex-wrap gap-3" data-hero="fade" style={i(2)}>
                <ButtonLink href="/membership" variant="red">Join the club</ButtonLink>
                <ButtonLink href="/training" variant="glass" arrow={false}>Come to training</ButtonLink>
              </div>
            </div>

            <ul className="mt-10 hidden grid-cols-3 border-t border-white/20 text-small md:grid lg:mt-14" data-hero="fade" style={i(3)}>
              <Confirm fact={training.day} as="li">
                <Link href="/training" className="group flex items-center justify-between gap-4 py-5 pr-8">
                  <span><span className="block text-white/60">Training</span><span className="font-semibold">{training.day.value}s, {training.time.value.split(" – ")[0]}</span></span>
                  <Arrow className="size-3.5 text-white/60" />
                </Link>
              </Confirm>
              <Confirm fact={matchday.day} as="li" className="border-l border-white/20">
                <Link href="/fixtures" className="group flex items-center justify-between gap-4 px-8 py-5">
                  <span><span className="block text-white/60">Matchday</span><span className="font-semibold">{matchday.day.value}s in the league</span></span>
                  <Arrow className="size-3.5 text-white/60" />
                </Link>
              </Confirm>
              <li className="border-l border-white/20">
                <Link href="#find-your-place" className="group flex items-center justify-between gap-4 py-5 pl-8">
                  <span><span className="block text-white/60">New to rugby?</span><span className="font-semibold">Find your place</span></span>
                  <Arrow className="size-3.5 text-white/60" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* The club */}
      <section aria-labelledby="club-title" className="section">
        <div className="frame">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-6">
              <Eyebrow>The club</Eyebrow>
              <h2 id="club-title" className="mt-6 text-statement" data-reveal="">
                Carrington is a friendly, single-squad rugby club. Beginners, returners and regulars train together on Wednesday nights and play together on Saturdays.
              </h2>
              <p className="mt-6 max-w-xl text-muted" data-reveal="" style={i(1)}>
                Founded in {club.founded} as {club.foundedAs}, the club has lost its ground, changed its name and nearly folded. It is still here because its people would not let it go.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3" data-reveal="" style={i(2)}>
                <TextLink href="/about">About the club</TextLink>
                <TextLink href="/history">Our history</TextLink>
              </div>
            </div>
            <Picture name="duskCoach" sizes="(min-width: 1024px) 34vw, 100vw" ratio="aspect-[4/5]" focus="50% 40%" className="lg:col-span-5 lg:col-start-8" />
          </div>

          <dl className="mt-20 grid gap-x-8 sm:grid-cols-3 lg:mt-28">
            {[
              { t: "Everyone plays", d: "No trials and no minimum standard. New players learn to tackle and fall safely before any contact." },
              { t: "One squad", d: "Everyone trains together, and Saturday’s team is picked from whoever turns up and puts the work in." },
              { t: "Run by volunteers", d: "Coaches, the committee and matchday helpers all give their time to keep the club going." },
            ].map((v, n) => (
              <div key={v.t} className="border-t border-line py-6" data-reveal="" style={i(n)}>
                <dt className="text-h3">{v.t}</dt>
                <dd className="mt-2 max-w-sm text-small text-muted">{v.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Teams and training */}
      <section aria-labelledby="play-title" className="pb-[var(--section)]">
        <div className="frame">
          <SectionHead
            id="play-title"
            layout="split"
            eyebrow="Play"
            title="Rugby for every level of experience."
            intro={<p>Carrington runs one senior men’s squad. Whether you’ve never played or have played for years, everyone starts in the same place: Wednesday training.</p>}
            action={<TextLink href="/teams">Teams and pathways</TextLink>}
          />
          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Rows items={pathways.map((p) => ({ title: p.title, text: p.body, href: "/membership" }))} />
            </div>
            <Picture name="carry" sizes="(min-width: 1024px) 34vw, 100vw" ratio="aspect-[4/3] lg:aspect-square" className="lg:col-span-4 lg:col-start-9" />
          </div>

          <div className="mt-20 lg:mt-24">
            <div className="flex flex-wrap items-end justify-between gap-6" data-reveal="">
              <h3 className="text-h3">Training</h3>
              <TextLink href="/training">Plan your first night</TextLink>
            </div>
            <div className="mt-6"><FactGrid items={trainingFacts()} /></div>
          </div>
        </div>
      </section>

      {/* Matchday */}
      <section aria-labelledby="matchday-title" className="panel on-dark bg-navy text-white">
        <div className="frame section">
          <SectionHead
            id="matchday-title"
            layout="row"
            eyebrow="Matchday"
            title="Saturdays in the league."
            intro={<Confirm fact={matchday.kickoff}>League rugby through the season, kick-off {matchday.kickoff.value.toLowerCase()}. Come and play, or come and support.</Confirm>}
            action={<ButtonLink href="/fixtures" variant="white">Fixtures and results</ButtonLink>}
          />
          <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5" data-reveal="">
              <SeasonFixtures />
            </div>
            <div className="lg:col-span-6 lg:col-start-7" data-reveal="" style={i(1)}>
              <p className="text-h3">Latest results</p>
              <div className="mt-6"><ResultsTable limit={4} tone="dark" /></div>
            </div>
          </div>
          {publishable(honours).map((h) => (
            <p key={h.season} className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line-dark pt-6 text-small text-mist" data-reveal="">
              <span className="font-semibold text-gold">Honours</span>
              <span>{h.season}: {h.title}</span>
            </p>
          ))}
        </div>
      </section>

      {/* Club life */}
      <section aria-labelledby="life-title" className="section">
        <div className="frame">
          <SectionHead
            id="life-title"
            layout="split"
            eyebrow="Club life"
            title="The friendships outlast the bruises."
            intro={<p>Players come for the rugby and stay for the people: away days, summer socials, the Christmas night out and the end-of-season Unders v Overs.</p>}
            action={<TextLink href="/community">Club life and community</TextLink>}
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-12 lg:h-[min(38vw,540px)]">
            <Picture name="socialGroup" sizes="(min-width: 640px) 58vw, 100vw" ratio="aspect-[4/3] sm:aspect-auto sm:h-full" className="sm:col-span-7 sm:h-full" />
            <Picture name="summerSocial" sizes="(min-width: 640px) 40vw, 100vw" ratio="aspect-[4/3] sm:aspect-auto sm:h-full" className="sm:col-span-5 sm:h-full" delay={120} />
          </div>
        </div>
      </section>

      {/* Join */}
      <section id="find-your-place" aria-labelledby="join-title" className="panel on-dark bg-navy text-white">
        <div className="frame section grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-5">
            <Eyebrow>Join Carrington</Eyebrow>
            <h2 id="join-title" className="mt-5 max-w-[14ch] text-h2" data-reveal="">Find your place at the club.</h2>
            <p className="mt-5 max-w-md text-lead text-mist" data-reveal="" style={i(1)}>
              Everyone’s first step is a little different. Tell us where you’re starting from and we’ll show you what happens next.
            </p>
            <ol className="mt-10 border-t border-line-dark">
              {["Get in touch so we know you’re coming", "Come to a Wednesday training session", "Register with the RFU when you’re ready to play"].map((s, n) => (
                <li key={s} className="flex gap-5 border-b border-line-dark py-4 text-small" data-reveal="" style={i(n + 2)}>
                  <span className="tabular text-mist">0{n + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal="" style={i(1)}>
            <FindYourPlace />
          </div>
        </div>
      </section>

      {/* News */}
      {stories.length ? (
        <section aria-labelledby="news-title" className="section">
          <div className="frame">
            <SectionHead id="news-title" layout="row" eyebrow="News" title="From the club." action={<ButtonLink href="/news" variant="outline">All news</ButtonLink>} />
            <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {stories.map((a, n) => <StoryCard key={a.slug} article={a} index={n} />)}
            </div>
          </div>
        </section>
      ) : null}

      {/* Partners */}
      <section aria-labelledby="partners-title" className="pb-[var(--section)]">
        <div className="frame">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <Eyebrow>Partners</Eyebrow>
              <h2 id="partners-title" className="mt-5 max-w-[16ch] text-h2" data-reveal="">Support grassroots rugby in Trafford.</h2>
              <p className="mt-5 max-w-md text-muted" data-reveal="" style={i(1)}>
                Local businesses keep the club going. In return, Carrington puts your name in front of players, families and visiting clubs every week of the season.
              </p>
              <div className="mt-8" data-reveal="" style={i(2)}>
                <ButtonLink href="/sponsors" variant="ink">Partner with the club</ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              {shownPartners.length ? (
                <ul className="mb-10 grid gap-x-8 sm:grid-cols-2">
                  {shownPartners.map((p) => (
                    <Confirm key={p.name} fact={p} as="li" className="border-t border-line py-4">
                      <p className="font-semibold">{p.name}</p>
                      <p className="text-small text-muted">{p.role}</p>
                    </Confirm>
                  ))}
                </ul>
              ) : null}
              <Rows items={partnerOptions.map((o) => ({ title: o.title, text: o.body }))} />
              <p className="mt-6 text-small text-muted">
                Affiliated to{" "}
                {affiliations.map((a, n) => (
                  <span key={a.name}>
                    <a href={a.href} className="link" target="_blank" rel="noopener noreferrer">{a.name}<span className="sr-only"> (opens in a new tab)</span></a>
                    {n < affiliations.length - 1 ? " and " : "."}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
