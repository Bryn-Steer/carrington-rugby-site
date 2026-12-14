import type { Sourced } from "@/lib/verification";

export interface Match extends Sourced {
  /** ISO date, e.g. "2026-09-26" */
  date: string;
  /** Only when the club has published it, e.g. "2:15pm". Never guessed. */
  kickoff?: string;
  opponent: string;
  venue: "home" | "away";
  competition: string;
  /** Present once played and scored. */
  score?: { carrington: number; opponent: number };
  /** Non-score outcomes such as walkovers. */
  outcomeNote?: string;
  outcome?: "W" | "L" | "D";
  reportSlug?: string;
}

export interface TableRow {
  position: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  pointsFor: number;
  pointsAgainst: number;
  points: number;
}

/* ======================================================================== */
/* 2026/27                                                                   */
/* ======================================================================== */

export const league = {
  name: "NOWIRUL Division 5 East",
  /** The full sponsored title, as the league publishes it. */
  fullName: "NOWIRUL County Courier Division 5 East",
  season: "2026/27",
  url: "https://www.nowirul.org.uk/nowirul.nsf/URL/JGOH-DVQKA2/",
} as const;

/** The club's home ground for 2026/27 (a ground share), as the club publishes it. */
export const homeGround = {
  name: "Trafford MV",
  address: "Finny Bank Lane, M33 6LR",
  status: "verified",
  source: "Club Instagram, 24 Sep 2026: “our first ever match at our new ground share” at Trafford MV, Finny Bank Lane, M33 6LR; repeated in every home matchday post since",
} as const satisfies Sourced & { name: string; address: string };

const nowirul = "NOWIRUL Division 5 East results and fixtures (league site, checked 14 Dec 2026)";
const ig = (date: string) => `${nowirul}; kick-off from the club’s Instagram matchday post (${date})`;
const comp = league.name;

/**
 * Every Carrington league match this season, oldest first. Scores, dates and
 * home/away come from the league; kick-off times only where the club posted
 * them. Upcoming kick-offs stay empty ("KO tbc") until the club announces them.
 *
 * To update: run `npm run league:check`, which compares this list and the
 * table below with the league site and prints anything that differs.
 */
export const season: Match[] = [
  { date: "2026-09-26", kickoff: "2:45pm", opponent: "Oldham 2nd XV", venue: "home", competition: comp, outcome: "W", score: { carrington: 37, opponent: 17 }, status: "verified", source: ig("24 Sep") },
  { date: "2026-10-03", opponent: "Heaton Moor 3rd XV", venue: "away", competition: comp, outcome: "W", outcomeNote: "Walkover", status: "verified", source: nowirul },
  { date: "2026-10-10", opponent: "Congleton 2nd XV", venue: "away", competition: comp, outcome: "L", score: { carrington: 26, opponent: 43 }, status: "verified", source: nowirul },
  { date: "2026-10-17", opponent: "Littleborough 3rd XV", venue: "home", competition: comp, outcome: "W", outcomeNote: "Walkover", status: "verified", source: nowirul },
  { date: "2026-10-24", kickoff: "3:00pm", opponent: "Stockport 4th XV", venue: "away", competition: comp, outcome: "L", score: { carrington: 10, opponent: 17 }, status: "verified", source: ig("22 Oct") },
  {
    date: "2026-10-31", kickoff: "2:15pm", opponent: "Broughton", venue: "away", competition: comp, outcome: "W", score: { carrington: 36, opponent: 13 }, status: "verified", source: ig("30 Oct"),
    note: "The league lists this as a Carrington home game, but the club’s matchday post says away at Broughton RUFC, Yew Street, M7 2HL. Shown as away. Check whether the return fixture on 13 Feb is reversed too.",
  },
  { date: "2026-11-21", kickoff: "2:15pm", opponent: "Broughton Park 3rd XV", venue: "home", competition: comp, outcome: "W", score: { carrington: 74, opponent: 24 }, status: "verified", source: ig("21 Nov") },
  { date: "2026-11-28", kickoff: "2:15pm", opponent: "Village Spartans", venue: "home", competition: comp, outcome: "W", score: { carrington: 24, opponent: 17 }, status: "verified", source: ig("27 and 28 Nov") },
  { date: "2026-12-12", kickoff: "2:15pm", opponent: "Congleton 2nd XV", venue: "home", competition: comp, outcome: "W", score: { carrington: 39, opponent: 19 }, status: "verified", source: ig("11 and 12 Dec") },

  { date: "2027-01-09", opponent: "Crewe & Nantwich 3rd XV", venue: "away", competition: comp, status: "verified", source: nowirul },
  { date: "2027-01-16", opponent: "Heaton Moor 3rd XV", venue: "home", competition: comp, status: "verified", source: nowirul },
  { date: "2027-01-23", opponent: "Littleborough 3rd XV", venue: "home", competition: comp, status: "verified", source: nowirul },
  { date: "2027-02-06", opponent: "Stockport 4th XV", venue: "home", competition: comp, status: "verified", source: nowirul },
  { date: "2027-02-13", opponent: "Broughton", venue: "away", competition: comp, status: "verified", source: nowirul, note: "The first meeting (31 Oct) was played at Broughton although the league listed it as home. Confirm the venue for this one." },
  { date: "2027-02-20", opponent: "Crewe & Nantwich 3rd XV", venue: "home", competition: comp, status: "verified", source: `${nowirul}; club social calendar (2 Aug) agrees it is a home game` },
  { date: "2027-02-27", opponent: "Oldham 2nd XV", venue: "away", competition: comp, status: "verified", source: nowirul },
  { date: "2027-03-06", opponent: "Sale FC Norsemen", venue: "away", competition: comp, status: "verified", source: nowirul },
  { date: "2027-03-13", opponent: "Village Spartans", venue: "away", competition: comp, status: "verified", source: nowirul },
  { date: "2027-04-10", opponent: "Broughton Park 3rd XV", venue: "away", competition: comp, status: "verified", source: nowirul },
  { date: "2027-04-17", opponent: "Sale FC Norsemen", venue: "home", competition: comp, status: "verified", source: `${nowirul}; club social calendar (2 Aug) agrees: final game of the season` },
];

/** League table as published by the league. Carrington's row is checked against `season` by the tests. */
export const leagueTable = {
  asOf: "2026-12-12",
  source: nowirul,
  rows: [
    { position: 1, team: "Village Spartans", played: 10, won: 9, drawn: 0, lost: 1, pointsFor: 381, pointsAgainst: 193, points: 47 },
    { position: 2, team: "Broughton", played: 11, won: 5, drawn: 0, lost: 6, pointsFor: 164, pointsAgainst: 277, points: 33 },
    { position: 3, team: "Carrington", played: 9, won: 7, drawn: 0, lost: 2, pointsFor: 246, pointsAgainst: 150, points: 32 },
    { position: 4, team: "Stockport 4th XV", played: 9, won: 5, drawn: 0, lost: 4, pointsFor: 301, pointsAgainst: 194, points: 30 },
    { position: 5, team: "Sale FC Norsemen", played: 7, won: 5, drawn: 0, lost: 2, pointsFor: 105, pointsAgainst: 68, points: 26 },
    { position: 6, team: "Oldham 2nd XV", played: 9, won: 4, drawn: 0, lost: 5, pointsFor: 221, pointsAgainst: 255, points: 24 },
    { position: 7, team: "Broughton Park 3rd XV", played: 9, won: 4, drawn: 0, lost: 5, pointsFor: 219, pointsAgainst: 309, points: 23 },
    { position: 8, team: "Crewe & Nantwich 3rd XV", played: 8, won: 4, drawn: 0, lost: 4, pointsFor: 208, pointsAgainst: 180, points: 22 },
    { position: 9, team: "Congleton 2nd XV", played: 8, won: 3, drawn: 0, lost: 5, pointsFor: 221, pointsAgainst: 250, points: 19 },
    { position: 10, team: "Littleborough 3rd XV", played: 8, won: 1, drawn: 0, lost: 7, pointsFor: 77, pointsAgainst: 202, points: 10 },
    { position: 11, team: "Heaton Moor 3rd XV", played: 6, won: 0, drawn: 0, lost: 6, pointsFor: 52, pointsAgainst: 117, points: 3 },
  ] satisfies TableRow[],
};

/* ======================================================================== */
/* Derived views: the site never hand-picks "latest" or "next"              */
/* ======================================================================== */

/** Today's date in the UK, as an ISO day. */
export function ukToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(now);
}

export const isPlayed = (m: Match) => Boolean(m.outcome);

/** Completed matches, most recent first. */
export function results(matches: Match[] = season): Match[] {
  return matches.filter(isPlayed).sort((a, b) => b.date.localeCompare(a.date));
}

/** Matches still to be played (today counts as upcoming), soonest first. */
export function upcoming(matches: Match[] = season, today: string = ukToday()): Match[] {
  return matches.filter((m) => !isPlayed(m) && m.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}

/** Played but no result entered yet. */
export function awaitingResult(matches: Match[] = season, today: string = ukToday()): Match[] {
  return matches.filter((m) => !isPlayed(m) && m.date < today).sort((a, b) => b.date.localeCompare(a.date));
}

export const latestResult = (matches: Match[] = season) => results(matches)[0];
export const nextFixture = (matches: Match[] = season, today: string = ukToday()) => upcoming(matches, today)[0];

export function record(matches: Match[] = season) {
  const played = results(matches);
  return {
    played: played.length,
    won: played.filter((m) => m.outcome === "W").length,
    drawn: played.filter((m) => m.outcome === "D").length,
    lost: played.filter((m) => m.outcome === "L").length,
    pointsFor: played.reduce((n, m) => n + (m.score?.carrington ?? 0), 0),
    pointsAgainst: played.reduce((n, m) => n + (m.score?.opponent ?? 0), 0),
  };
}

export const carringtonRow = () => leagueTable.rows.find((r) => r.team === "Carrington");

export function ordinal(n: number) {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export function formatMatchDate(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short", year: "numeric" }) {
  return new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "Europe/London" }).format(new Date(`${iso}T12:00:00Z`));
}

/** Where fixtures and results are published. Only the league and channels the club runs. */
export const fixtureSources: ({ label: string; href: string; note: string } & Sourced)[] = [
  { label: "League table and fixtures", href: league.url, note: `${league.fullName}, on the league’s own site`, status: "verified", source: "NOWIRUL league site" },
  { label: "Carrington on Pitchero", href: "https://www.pitchero.com/clubs/carrington1", note: "Older results and news, up to 2019", status: "verified", source: "Club’s own Pitchero site" },
];

/* ======================================================================== */
/* Archive                                                                   */
/* ======================================================================== */

/** 2018/19, the last season the club published on Pitchero. Kept for the record. */
const pitchero = "Pitchero match centre (2018/19)";
export const resultsArchive: Match[] = [
  { date: "2019-04-13", opponent: "Sefton 2nd XV", venue: "away", competition: "Halbro North West Leagues, Division 3 South", outcome: "L", outcomeNote: "Walkover to Sefton", status: "verified", source: pitchero },
  { date: "2019-04-06", opponent: "Glossop 3rd XV", venue: "home", competition: "Halbro North West Leagues, Division 3 South", outcome: "W", score: { carrington: 54, opponent: 17 }, status: "verified", source: pitchero },
  { date: "2019-03-30", opponent: "Manchester Village Spartans", venue: "away", competition: "Halbro North West Leagues, Division 3 South", outcome: "W", score: { carrington: 57, opponent: 0 }, status: "verified", source: pitchero },
  { date: "2019-03-23", opponent: "Capenhurst", venue: "home", competition: "Halbro North West Leagues, Division 3 South", outcome: "W", score: { carrington: 32, opponent: 24 }, status: "verified", source: pitchero },
  { date: "2019-03-02", opponent: "Manchester 2nd XV", venue: "home", competition: "Halbro North West Leagues, Division 3 South", outcome: "L", score: { carrington: 17, opponent: 53 }, status: "verified", source: pitchero },
  { date: "2019-02-23", opponent: "Glossop 3rd XV", venue: "away", competition: "Halbro North West Leagues, Division 3 South", outcome: "W", score: { carrington: 34, opponent: 24 }, status: "verified", source: pitchero },
];

export const archiveSeasonLabel = "2018/19";
