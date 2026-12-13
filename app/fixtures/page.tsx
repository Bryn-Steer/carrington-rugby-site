import { FactGrid, matchdayFacts, PageHeader, ResultsTable, SeasonFixtures } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { SectionHead } from "@/components/ui";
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
      <PageHeader
        title={["Fixtures and results."]}
        crumbs={[{ href: "/fixtures", label: "Fixtures and results" }]}
        photo="tackle"
        focus="55% 40%"
        intro={<p>League rugby on {matchday.day.value}s through the season. Players, families and anyone who fancies an afternoon of rugby are welcome on the touchline.</p>}
      />

      <section aria-label="Matchday essentials" className="pt-12 lg:pt-16">
        <div className="frame"><FactGrid items={matchdayFacts()} columns={3} /></div>
      </section>

      <div className="h-[var(--section)]" aria-hidden="true" />

      <section aria-labelledby="season" className="on-dark bg-night-glow grain mask-in overflow-hidden text-white">
        <div className="frame section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead id="season" eyebrow="This season" title="Season 2026/27" intro={<p className="text-mist">Fixtures are added as soon as the club confirms them.</p>} />
          </div>
          <div className="lg:col-span-7 lg:col-start-6"><SeasonFixtures tone="dark" /></div>
        </div>
      </section>

      <section aria-labelledby="results" className="section">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead
              id="results"
              eyebrow="Results"
              title="The last published season."
              intro={<p>The most recent results the club has published online, from {archiveSeasonLabel}. Newer results will be added as they are confirmed. Scores are shown Carrington first.</p>}
            />
          </div>
          <div className="min-w-0 lg:col-span-7 lg:col-start-6"><ResultsTable /></div>
        </div>
      </section>

      <section aria-labelledby="honours" className="pb-[var(--section)]">
        <div className="frame grid gap-8 lg:grid-cols-12 lg:gap-8">
          <h2 id="honours" className="text-h3 lg:col-span-4">Honours</h2>
          <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
            {honours.map((h) => (
              <li key={h.season} className="flex items-baseline justify-between gap-6 border-b border-line py-5">
                <span className="text-h3">{h.title}</span>
                <span className="tabular text-muted">{h.season}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {events.map((e, i) => <JsonLd key={i} data={e} />)}
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Fixtures and results", path: "/fixtures" }])} />
    </>
  );
}
