import { describe, expect, it } from "vitest";
import { awaitingResult, carringtonRow, latestResult, nextFixture, record, season, ukToday, upcoming, type Match } from "@/content/fixtures";
import { clubMatches, parseLeaguePage } from "@/lib/nowirul";

describe("season data", () => {
  it("agrees with the league's own table for Carrington", () => {
    const row = carringtonRow()!;
    const r = record();
    expect(r).toMatchObject({ played: row.played, won: row.won, drawn: row.drawn, lost: row.lost, pointsFor: row.pointsFor, pointsAgainst: row.pointsAgainst });
    expect(row).toMatchObject({ position: 3, points: 32 });
  });

  it("only carries kick-off times the club has published", () => {
    for (const m of season.filter((m) => m.kickoff)) expect(m.source).toMatch(/Instagram/);
  });

  it("keeps dates in order and every match sourced", () => {
    const dates = season.map((m) => m.date);
    expect([...dates].sort()).toEqual(dates);
    for (const m of season) expect(m.source.length).toBeGreaterThan(10);
  });
});

describe("latest and next are worked out from the date", () => {
  it("on 14 Dec 2026: latest is the Congleton win, next is Crewe away", () => {
    expect(latestResult()).toMatchObject({ date: "2026-12-12", opponent: "Congleton 2nd XV", score: { carrington: 39, opponent: 19 } });
    expect(nextFixture(season, "2026-12-14")).toMatchObject({ date: "2027-01-09", opponent: "Crewe & Nantwich 3rd XV", venue: "away" });
  });

  it("a fixture stays 'next' on matchday, then waits for its result", () => {
    expect(nextFixture(season, "2027-01-09")?.date).toBe("2027-01-09");
    expect(nextFixture(season, "2027-01-10")?.date).toBe("2027-01-16");
    expect(awaitingResult(season, "2027-01-10").map((m) => m.date)).toEqual(["2027-01-09"]);
  });

  it("a newly entered result becomes the latest without touching any page", () => {
    const withResult: Match[] = season.map((m) =>
      m.date === "2027-01-09" ? { ...m, outcome: "W", score: { carrington: 20, opponent: 10 } } : m,
    );
    expect(latestResult(withResult)?.date).toBe("2027-01-09");
    expect(awaitingResult(withResult, "2027-01-10")).toEqual([]);
  });

  it("after the last game there is nothing upcoming", () => {
    expect(upcoming(season, "2027-04-18")).toEqual([]);
  });

  it("uses the UK date, not the server's", () => {
    // 23:30 UTC on 31 Mar 2027 is already 1 April in British Summer Time.
    expect(ukToday(new Date("2027-03-31T23:30:00Z"))).toBe("2027-04-01");
    expect(ukToday(new Date("2026-12-14T23:30:00Z"))).toBe("2026-12-14");
  });
});

describe("league page parser", () => {
  const html = `
    <div>Team P W D L F A +/- Pts</div>
    <tr><td>1</td><td>Village Spartans</td><td>10</td><td>9</td><td>0</td><td>1</td><td>381</td><td>193</td><td>188</td><td>47</td></tr>
    <tr><td>3</td><td>Carrington</td><td>9</td><td>7</td><td>0</td><td>2</td><td>246</td><td>150</td><td>96</td><td>32</td></tr>
    <p>Saturday, 3 October 2026</p>
    <p>Heaton Moor RUFC 3rd XV Men Away Walkover Carrington</p>
    <p>Saturday, 10 October 2026</p>
    <p>Congleton 2nd XV 43 26 Carrington</p>
    <p>Broughton Park 3rd XV 20 64 Village Spartans</p>
    <p>Saturday, 12 December 2026</p>
    <p>Carrington 39 19 Congleton 2nd XV</p>
    <p>Saturday, 9 January 2027</p>
    <p>Crewe &amp; Nantwich 3rd XV v Carrington</p>
    <p>Saturday, 12 December 2026</p>
    <p>Carrington 39 19 Congleton 2nd XV</p>`;

  it("reads the table, results, walkovers and fixtures once each", () => {
    const { table, matches } = parseLeaguePage(html);
    expect(table.map((r) => [r.position, r.team, r.points])).toEqual([[1, "Village Spartans", 47], [3, "Carrington", 32]]);
    expect(matches).toHaveLength(5);
    expect(clubMatches(matches, "Carrington")).toEqual([
      { date: "2026-10-03", opponent: "Heaton Moor 3rd XV", venue: "away", score: undefined, outcome: "W", walkover: true, postponed: false },
      { date: "2026-10-10", opponent: "Congleton 2nd XV", venue: "away", score: { carrington: 26, opponent: 43 }, outcome: "L", walkover: false, postponed: false },
      { date: "2026-12-12", opponent: "Congleton 2nd XV", venue: "home", score: { carrington: 39, opponent: 19 }, outcome: "W", walkover: false, postponed: false },
      { date: "2027-01-09", opponent: "Crewe & Nantwich 3rd XV", venue: "away", score: undefined, outcome: undefined, walkover: false, postponed: false },
    ]);
  });
});
