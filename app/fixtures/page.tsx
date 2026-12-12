import { FixtureBoard, JoinBand, PageHero, ResultsArchive } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { JsonLd } from "@/components/JsonLd";
import { SectionHead } from "@/components/ui";
import { club, honours, matchday, siteUrl } from "@/content/club";
import { upcomingFixtures } from "@/content/fixtures";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { publishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "Fixtures and results",
  description: "Carrington RUFC fixtures, results and match information. League rugby on Saturdays through the season.",
  path: "/fixtures",
});

export default function FixturesPage() {
  const fixtures = publishable(upcomingFixtures);
  const events = fixtures.map((m) => ({
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: m.venue === "home" ? `${club.name} v ${m.opponent}` : `${m.opponent} v ${club.name}`,
    startDate: `${m.date}T${(m.kickoff ?? "15:00").replace(/[^\d:]/g, "")}:00+00:00`,
    sport: "Rugby union",
    homeTeam: { "@type": "SportsTeam", name: m.venue === "home" ? club.name : m.opponent },
    awayTeam: { "@type": "SportsTeam", name: m.venue === "home" ? m.opponent : club.name },
    organizer: { "@id": `${siteUrl}/#club` },
  }));

  return (
    <>
      <PageHero
        title="Fixtures and results"
        intro={<p>League rugby on {matchday.day.value}s through the season. Players, families and anyone who fancies an afternoon of rugby are welcome on the touchline.</p>}
        photo="tackle"
        crumbs={[{ href: "/fixtures", label: "Fixtures" }]}
      />

      <section aria-labelledby="season" className="py-section">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead id="season" title="This season">
              <p>The 2026/27 fixture list will be published here as matches are confirmed.</p>
            </SectionHead>
            <dl className="mt-10 space-y-5">
              <Confirm fact={matchday.kickoff} as="div" className="border-t-2 border-navy pt-3">
                <dt className="kicker text-slate">Kick-off</dt>
                <dd className="font-display text-3xl font-extrabold uppercase">{matchday.kickoff.value}</dd>
              </Confirm>
              <Confirm fact={matchday.venue} as="div" className="border-t-2 border-navy pt-3">
                <dt className="kicker text-slate">Venue</dt>
                <dd className="font-display text-3xl font-extrabold uppercase">{matchday.venue.value}</dd>
              </Confirm>
            </dl>
          </div>
          <div className="lg:col-span-7"><FixtureBoard /></div>
        </div>
      </section>

      <section aria-label="Results archive" className="bg-chalk py-section">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8"><ResultsArchive /></div>
          <aside className="lg:col-span-4">
            <h2 className="font-display text-3xl font-extrabold uppercase">Honours</h2>
            <ul className="mt-4 space-y-4">
              {honours.map((h) => (
                <li key={h.season} className="border-t-4 border-gold bg-white p-5">
                  <p className="font-display text-4xl leading-none font-extrabold text-scarlet">{h.season}</p>
                  <p className="mt-1 font-semibold">{h.title}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <JoinBand title="Want a game on Saturday?">
        <p>Saturday’s team is picked from the players who train on Wednesday. Come along, get to know the squad, and you could be in the matchday squad sooner than you think.</p>
      </JoinBand>
      {events.map((e, i) => <JsonLd key={i} data={e} />)}
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Fixtures and results", path: "/fixtures" }])} />
    </>
  );
}
