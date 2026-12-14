import { FactGrid, LeagueTable, leagueStanding, matchdayFacts, PageHeader, ResultsTable, SeasonFixtures } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { SectionHead } from "@/components/ui";
import { club, honours, matchday, siteUrl } from "@/content/club";
import { homeGround, league, record, ukToday, upcoming } from "@/content/fixtures";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { publishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "Fixtures and results",
  description: "Carrington RUFC fixtures, results and league table for 2026/27 in NOWIRUL Division 5 East. Home games at Trafford MV on Saturdays.",
  path: "/fixtures",
});

/** Rebuild at most hourly, so played fixtures move out of "coming up" by themselves. */
export const revalidate = 3600;

/** "2:15pm" to "14:15". Only used when the club has published a kick-off. */
function to24h(kickoff: string) {
  const m = kickoff.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i);
  if (!m) return undefined;
  const h = (Number(m[1]) % 12) + (m[3].toLowerCase() === "pm" ? 12 : 0);
  return `${String(h).padStart(2, "0")}:${m[2] ?? "00"}`;
}

export default function FixturesPage() {
  const today = ukToday();
  const fixtures = publishable(upcoming(undefined, today));
  const rec = record();
  const standing = leagueStanding();
  const events = fixtures.filter((m) => !m.state).map((m) => ({
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: m.venue === "home" ? `${club.name} v ${m.opponent}` : `${m.opponent} v ${club.name}`,
    // Date only unless the club has published a kick-off: never a guessed time.
    startDate: m.kickoff && to24h(m.kickoff) ? `${m.date}T${to24h(m.kickoff)}` : m.date,
    ...(m.venue === "home" && !m.venueTbc ? { location: { "@type": "Place", name: homeGround.name, address: homeGround.address } } : {}),
    sport: "Rugby union",
    // Home and away only when not in doubt.
    ...(m.venueTbc
      ? { competitor: [{ "@type": "SportsTeam", name: club.name }, { "@type": "SportsTeam", name: m.opponent }] }
      : {
          homeTeam: { "@type": "SportsTeam", name: m.venue === "home" ? club.name : m.opponent },
          awayTeam: { "@type": "SportsTeam", name: m.venue === "home" ? m.opponent : club.name },
        }),
    organizer: { "@id": `${siteUrl}/#club` },
  }));

  return (
    <>
      <PageHeader
        title={["Fixtures and results."]}
        crumbs={[{ href: "/fixtures", label: "Fixtures and results" }]}
        photo="tackle"
        intro={<p>League rugby in {league.name} on {matchday.day.value}s, with home games at {homeGround.name}. Players, families and anyone who fancies an afternoon of rugby are welcome on the touchline.</p>}
      />

      <section aria-label="Matchday essentials" className="pt-12 lg:pt-16">
        <div className="frame"><FactGrid items={matchdayFacts()} columns={3} /></div>
      </section>

      <div className="h-[var(--section)]" aria-hidden="true" />

      <section aria-labelledby="season" className="on-dark bg-night-glow grain mask-in overflow-hidden text-white">
        <div className="frame section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead id="season" eyebrow="Coming up" title={`Season ${league.season}`} intro={<p className="text-mist">League fixtures as the league publishes them. Kick-off times are added when the club announces each game.</p>} />
          </div>
          <div className="lg:col-span-7 lg:col-start-6"><SeasonFixtures tone="dark" limit={20} today={today} /></div>
        </div>
      </section>

      <section aria-labelledby="results" className="section">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead
              id="results"
              eyebrow="Results"
              title={`${rec.won} wins from ${rec.played}.`}
              intro={<p>Every league result this season, most recent first. Scores are shown Carrington first.</p>}
            />
          </div>
          <div className="min-w-0 lg:col-span-7 lg:col-start-6"><ResultsTable today={today} /></div>
        </div>
      </section>

      <section aria-labelledby="table" className="pb-[var(--section)]">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead
              id="table"
              eyebrow="League table"
              title={standing ? `${standing.label.split(" in ")[0]} in the league.` : "League table."}
              intro={<p>{league.fullName}, {league.season}.</p>}
            />
          </div>
          <div className="min-w-0 lg:col-span-7 lg:col-start-6"><LeagueTable /></div>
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
