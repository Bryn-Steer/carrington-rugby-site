import Link from "next/link";
import { FixtureBoard, JoinBand, MoreLink, NewsCard } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { ButtonLink, Photo, SectionHead } from "@/components/ui";
import { club, honours, matchday, officials, training } from "@/content/club";
import { articles } from "@/content/news";
import { partners } from "@/content/sponsors";
import { pageMetadata } from "@/lib/seo";
import { publishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "Carrington RUFC | Rugby club in Carrington, Manchester",
  absoluteTitle: true,
  description:
    "Carrington RUFC, “The Pigs”, is a friendly grassroots rugby union club in Carrington, Greater Manchester. Beginners and returning players welcome. Train with us on Wednesday evenings.",
  path: "/",
});

export default function HomePage() {
  const news = publishable(articles);
  const [lead, ...rest] = news;
  const shownPartners = publishable(partners);

  return (
    <>
      {/* HERO ----------------------------------------------------------- */}
      <section aria-labelledby="hero-title" className="on-navy relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 -z-10">
          <Photo name="huddle" sizes="100vw" priority quality={75} />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,32,58,0.92)_0%,rgba(18,32,58,0.65)_45%,rgba(18,32,58,0.15)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy via-navy/60 to-transparent" />
        </div>

        <div className="frame flex flex-1 flex-col justify-end pt-32 pb-14 sm:pb-20">
          <p className="kicker mb-5 text-gold">Carrington RUFC, est. {club.founded}</p>
          <h1 id="hero-title" className="rise text-mega uppercase">
            <span className="block" style={{ ["--i" as string]: 0 }}>Find your</span>
            <span className="block" style={{ ["--i" as string]: 1 }}>place on</span>
            <span className="block" style={{ ["--i" as string]: 2 }}>the pitch.</span>
          </h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="max-w-xl text-lede text-white/90 lg:col-span-6">
              Grassroots rugby union for Carrington, Partington and the rest of Trafford. Never played, not played for years, or played all your life: there’s a place for you in the Pigs.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
              <ButtonLink href="/training" variant="gold">Come to training</ButtonLink>
              <ButtonLink href="/fixtures" variant="outline-light">Fixtures and results</ButtonLink>
            </div>
          </div>
        </div>

        {/* The training strip sits on the crest's diagonal split */}
        <div className="relative">
          <div aria-hidden="true" className="halves h-3" />
          <Confirm fact={training.venue} as="div" className="block bg-white text-navy">
            <div className="frame flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:gap-6">
              <p className="font-display text-2xl leading-none font-extrabold uppercase">Training every {training.day.value}</p>
              <p className="text-slate">
                {training.time.value} at {training.venue.value}, {training.postcode.value}. {training.cost.value}.
              </p>
              <Link href="/training" className="link font-semibold sm:ml-auto">What to expect</Link>
            </div>
          </Confirm>
        </div>
      </section>

      {/* MATCHDAY ------------------------------------------------------- */}
      <section aria-labelledby="matchday" className="py-section">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:pt-6">
            <SectionHead id="matchday" title="Matchday">
              <Confirm fact={matchday.kickoff} as="div">
                <p>
                  League rugby on {matchday.day.value}s through the season, kick-off {matchday.kickoff.value.toLowerCase()}. Come and play, or come and shout.
                </p>
              </Confirm>
            </SectionHead>
            <ul className="mt-10 space-y-4">
              {honours.map((h) => (
                <li key={h.season} className="flex items-baseline gap-4 border-t-2 border-navy pt-4">
                  <span className="font-display text-4xl leading-none font-extrabold text-scarlet">{h.season}</span>
                  <span className="font-semibold">{h.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <FixtureBoard />
          </div>
        </div>
      </section>

      {/* OUR CLUB ------------------------------------------------------- */}
      <section aria-labelledby="our-club" className="relative overflow-hidden bg-chalk py-section">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-5">
            <div aria-hidden="true" data-year={club.founded} className="font-display text-[clamp(7rem,22vw,17rem)] leading-[0.78] font-black text-navy/[0.07] select-none before:content-[attr(data-year)]" />
            <div className="-mt-[0.45em] lg:-mt-[0.55em]">
              <SectionHead id="our-club" title={<>Rugby in Carrington since {club.founded}</>}>
                <p>
                  The club began in September {club.founded} as {club.foundedAs}, the works team of the Shell site. When the works social club closed, the players refused to let the team fold. They found a pitch on Manchester Road and made The Windmill opposite their clubhouse.
                </p>
                <p className="mt-4">
                  Names have changed, the club once nearly folded, and it came back stronger. That’s the Pigs: stubborn, welcoming, and still turning out in red and gold.
                </p>
              </SectionHead>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
                <MoreLink href="/history">Read the club history</MoreLink>
                <MoreLink href="/about">About the club</MoreLink>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <figure className="relative">
              <div className="relative aspect-[16/9] w-full overflow-hidden lg:w-[112%]">
                <Photo name="squad" sizes="(min-width: 1024px) 62vw, 100vw" />
              </div>
              <figcaption className="mt-3 text-sm text-slate">The Carrington squad in the club’s red and gold.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* FIND YOUR TEAM ------------------------------------------------- */}
      <section aria-labelledby="find-your-team" className="on-navy relative overflow-hidden bg-navy py-section text-white">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="relative hidden lg:col-span-4 lg:block">
            <div className="cut-tl relative h-full min-h-[34rem] overflow-hidden [--cut:4rem]">
              <Photo name="duskPlayer" sizes="30vw" />
            </div>
          </div>
          <div className="lg:col-span-8 lg:pl-6">
            <SectionHead id="find-your-team" tone="dark" title="One squad. Every kind of player.">
              <p>
                Carrington runs a senior men’s XV. Everyone trains together on Wednesdays, and the team for Saturday is picked from the same squad. Wherever you’re starting from, here’s how it works.
              </p>
            </SectionHead>
            <div className="mt-12 grid gap-px bg-white/15 sm:grid-cols-3">
              {[
                { title: "Never played", body: "Start with the basics: handling, safe tackling and how the game fits together. You’ll be paired with experienced players and nobody will throw you in before you’re ready." },
                { title: "Coming back", body: "Not played since school or university? Most of the squad has been there. Pick up where you left off, at your own pace, and build back to a Saturday." },
                { title: "Played for years", body: "Moved to the area or looking for a new club? Come to a session, meet the captain and coaches, and get yourself in contention." },
              ].map((p) => (
                <div key={p.title} className="bg-navy p-6 sm:p-7">
                  <h3 className="font-display text-3xl font-extrabold text-gold uppercase">{p.title}</h3>
                  <p className="mt-3 text-mist">{p.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-mist">
                Led by{" "}
                {officials.filter((o) => o.role !== "Chairman").map((o, i, arr) => (
                  <Confirm key={o.role} fact={o}>
                    {o.role.toLowerCase()} {o.shortName}
                    {i < arr.length - 1 ? " and " : ""}
                  </Confirm>
                ))}
                .
              </p>
              <ButtonLink href="/teams" variant="gold">Meet the team</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* MORE THAN RUGBY ------------------------------------------------ */}
      <section aria-labelledby="more-than-rugby" className="py-section">
        <div className="frame">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHead id="more-than-rugby" title="More than rugby" className="lg:col-span-7">
              <p>
                The friendships last longer than the bruises. Socials, away days, the Unders v Overs tradition, and plenty of time in the pub afterwards.
              </p>
            </SectionHead>
            <div className="lg:col-span-5 lg:text-right">
              <MoreLink href="/community">Club life and community</MoreLink>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-6 lg:grid-rows-[repeat(2,minmax(0,16rem))]">
            <figure className="relative aspect-[4/3] overflow-hidden sm:col-span-6 lg:col-span-3 lg:row-span-2 lg:aspect-auto">
              <Photo name="socialGroup" sizes="(min-width: 1024px) 48vw, 100vw" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-5 pt-16 text-white">
                <span className="font-display text-3xl font-extrabold uppercase">Days out together</span>
              </figcaption>
            </figure>
            <figure className="relative aspect-[4/3] overflow-hidden sm:col-span-3 lg:col-span-2 lg:aspect-auto">
              <Photo name="summerSocial" sizes="(min-width: 1024px) 32vw, 50vw" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-4 pt-12 text-white">
                <span className="font-display text-2xl font-extrabold uppercase">Summer socials</span>
              </figcaption>
            </figure>
            <div className="flex flex-col justify-between bg-gold p-6 text-navy sm:col-span-3 lg:col-span-1">
              <p className="font-display text-2xl leading-none font-extrabold uppercase">Family Funday</p>
              <p className="mt-4 text-sm">
                In 2015 the club held a Family Funday to raise money for the Willow Rose Fund.
              </p>
            </div>
            <div className="on-navy flex flex-col justify-between bg-navy p-6 text-white sm:col-span-3 lg:col-span-1">
              <p className="font-display text-2xl leading-none font-extrabold text-gold uppercase">Unders v Overs</p>
              <p className="mt-4 text-sm text-mist">
                The end-of-season grudge match between the club’s younger and older players.
              </p>
            </div>
            <figure className="relative aspect-[4/3] overflow-hidden sm:col-span-3 lg:col-span-2 lg:aspect-auto">
              <Photo name="squadLine" sizes="(min-width: 1024px) 32vw, 50vw" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-4 pt-12 text-white">
                <span className="font-display text-2xl font-extrabold uppercase">After the final whistle</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* NEWS ----------------------------------------------------------- */}
      <section aria-labelledby="club-news" className="border-t border-navy/10 py-section">
        <div className="frame">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead id="club-news" title="Club news" />
            <MoreLink href="/news">All news</MoreLink>
          </div>
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
            {lead ? <div className="lg:col-span-7"><NewsCard article={lead} size="lead" /></div> : null}
            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {rest.slice(0, 2).map((a) => (
                <NewsCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SPONSORS ------------------------------------------------------- */}
      <section aria-labelledby="partners" className="bg-chalk py-16 sm:py-20">
        <div className="frame grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 id="partners" className="text-heading uppercase">Sponsors and partners</h2>
            <p className="mt-3 max-w-md text-slate">
              Local businesses keep grassroots rugby going. Put your name on the shirts, the pitch side or the club’s socials.
            </p>
          </div>
          <div className="lg:col-span-7">
            {shownPartners.length ? (
              <ul className="grid grid-cols-2 gap-px bg-navy/15 sm:grid-cols-4">
                {shownPartners.map((p) => (
                  <Confirm key={p.name} fact={p} as="li" className="flex min-h-28 flex-col justify-center bg-chalk p-4">
                    <span className="font-display text-2xl leading-none font-extrabold uppercase">{p.name}</span>
                    <span className="mt-1 text-sm text-slate">{p.role}</span>
                  </Confirm>
                ))}
              </ul>
            ) : null}
            <div className="mt-6">
              <ButtonLink href="/sponsors" variant="outline-dark">Become a sponsor</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <JoinBand />
    </>
  );
}
