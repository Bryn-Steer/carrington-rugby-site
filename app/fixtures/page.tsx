import { Closing, IntroWindow, MatchdayFacts, ResultsLedger, SeasonLedger } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { Folio, Lines } from "@/components/ui";
import { club, honours, matchday, siteUrl } from "@/content/club";
import { archiveSeasonLabel, upcomingFixtures } from "@/content/fixtures";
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
      <IntroWindow
        title={["Matchday."]}
        crumbs={[{ href: "/fixtures", label: "Fixtures and results" }]}
        photo="tackle"
        focus="55% 40%"
        intro={<p>League rugby on {matchday.day.value}s through the season. Players, families and anyone who fancies an afternoon of rugby are welcome on the touchline.</p>}
        aside={<MatchdayFacts />}
      />

      <section aria-labelledby="season" className="on-dark border-t border-white/10 bg-midnight py-section text-bone">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Folio n="01" tone="dark">This season</Folio>
            <h2 id="season" className="mt-10 text-heading">Season 2026/27</h2>
            <p className="mt-5 max-w-xs text-fog">Fixtures are added as soon as the club confirms them, with structured data so they appear correctly in search.</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6"><SeasonLedger /></div>
        </div>
      </section>

      <section aria-labelledby="results" className="bg-paper py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Folio n="02">Results</Folio>
            <h2 id="results" className="mt-10 text-title" data-reveal="">
              <Lines lines={["The last", <span key="v" className="voice text-red-deep">published season.</span>]} />
            </h2>
            <p className="mt-8 max-w-sm text-stone">
              These are the most recent results the club has published online, from {archiveSeasonLabel}. Newer results will be added here as they are confirmed. Scores are shown Carrington first.
            </p>
          </div>
          <div className="min-w-0 lg:col-span-7 lg:col-start-6"><ResultsLedger /></div>
        </div>
      </section>

      <section aria-labelledby="honours" className="border-t border-midnight/10 bg-paper py-section">
        <div className="frame grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <Folio n="03">Honours</Folio>
            <h2 id="honours" className="sr-only">Honours</h2>
          </div>
          <ul className="lg:col-span-8">
            {honours.map((h) => (
              <li key={h.season} className="flex flex-wrap items-baseline gap-x-10 gap-y-2" data-reveal="fade">
                <span className="tabular font-display text-[clamp(5rem,14vw,12rem)] leading-[0.8] font-bold tracking-[-0.04em] text-red [font-variation-settings:'wdth'_100,'opsz'_96]">{h.season}</span>
                <span className="voice text-[clamp(1.8rem,3vw,2.8rem)] leading-tight">{h.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing photo="maul" title={["Want a game", <span key="v" className="voice text-gold">on Saturday?</span>]} secondary={{ href: "/training", label: "Training details" }}>
        <p>Saturday’s team is picked from the players who train on Wednesday. Come along, get to know the squad, and you could be in the matchday squad sooner than you think.</p>
      </Closing>
      {events.map((e, i) => <JsonLd key={i} data={e} />)}
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Fixtures and results", path: "/fixtures" }])} />
    </>
  );
}
