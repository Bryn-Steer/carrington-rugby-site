import type { Sourced } from "@/lib/verification";

import data from "./data/season-2026-27.json";

export interface Match extends Sourced {
  /** ISO date, e.g. "2026-09-26" */
  date: string;
  /** Only when the club has published it, e.g. "2:15pm". Never guessed. */
  kickoff?: string;
  opponent: string;
  venue: "home" | "away";
  /** Home/away is in doubt (league and club disagree, or a query is open): shown as "Venue tbc". */
  venueTbc?: boolean;
  competition: string;
  /** Present once played and scored. */
  score?: { carrington: number; opponent: number };
  /** Non-score outcomes such as walkovers. */
  outcomeNote?: string;
  outcome?: "W" | "L" | "D";
  /** Set by the league: the match did not go ahead on this date. */
  state?: "postponed" | "cancelled" | "abandoned";
  /** The club's own announcement, if there was one. */
  clubPost?: string;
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

/** One match as stored in content/data: the league's record plus the club's announcement. */
export interface StoredMatch {
  date: string;
  opponent: string;
  /** As the league lists it. */
  venue: "home" | "away";
  score?: { carrington: number; opponent: number };
  outcome?: "W" | "L" | "D";
  walkover?: boolean;
  state?: "postponed" | "cancelled" | "abandoned";
  club?: { post: string; posted: string; venue?: "home" | "away"; kickoff?: string; detail?: string };
  /** An open question for the club. While set, home/away is shown as "Venue tbc". */
  query?: string;
}

export interface SeasonData {
  competition: { name: string; fullName: string; season: string; url: string; club: string };
  /** When the league page was last compared with this file. */
  checked: string;
  table: { asOf: string; rows: TableRow[] };
  matches: StoredMatch[];
  /** Every update: when, from what, and what changed. */
  log: { date: string; by: string; source: string; changes: string[] }[];
}

/* ======================================================================== */
/* 2026/27                                                                   */
/* ======================================================================== */

export const seasonData = data as SeasonData;
export const league = seasonData.competition;

/** The club's home ground for 2026/27 (a ground share), as the club publishes it. */
export const homeGround = {
  name: "Trafford MV",
  address: "Finny Bank Road, Sale, M33 6LR",
  status: "verified",
  source: "Club Instagram, 24 Sep 2026: “our first ever match at our new ground share” at Trafford MV, Finny Bank Lane, M33 6LR; repeated in every home matchday post since. The club posts say “Finny Bank Lane”; the postal address is Finny Bank Road (Food Standards Agency, CAMRA and Trafford MV listings, checked 14 Dec 2026)",
} as const satisfies Sourced & { name: string; address: string };

/** League record plus club announcement, resolved into what the site shows. */
export function toMatch(m: StoredMatch, competition = league.name, checked = seasonData.checked): Match {
  const conflict = m.club?.venue && m.club.venue !== m.venue;
  const notes = [
    conflict ? `The league lists this as ${m.venue === "home" ? "a Carrington home game" : "an away game"}, but the club’s post (${m.club!.posted}) says ${m.club!.venue}${m.club!.detail ? ` (${m.club!.detail})` : ""}. Shown as “Venue tbc” until confirmed.` : "",
    m.query ?? "",
  ].filter(Boolean);
  return {
    date: m.date,
    opponent: m.opponent,
    venue: m.venue,
    venueTbc: Boolean(conflict || m.query) || undefined,
    competition,
    kickoff: m.club?.kickoff,
    score: m.score,
    outcome: m.outcome,
    outcomeNote: m.walkover ? "Walkover" : undefined,
    state: m.state,
    clubPost: m.club?.post,
    status: "verified",
    source: `${league.fullName}, league site (checked ${checked})${m.club ? `; club Instagram post of ${m.club.posted}` : ""}`,
    note: notes.length ? notes.join(" ") : undefined,
  };
}

/** Every Carrington league match this season, oldest first. Edit content/data/season-2026-27.json, not this. */
export const season: Match[] = seasonData.matches.map((m) => toMatch(m)).sort((a, b) => a.date.localeCompare(b.date));

/** League table as published by the league. Carrington's row is checked against `season` by the tests. */
export const leagueTable = { asOf: seasonData.table.asOf, source: `${league.fullName}, league site`, rows: seasonData.table.rows };

export function venueLabel(m: Pick<Match, "venue" | "venueTbc">) {
  return m.venueTbc ? "Venue tbc" : m.venue === "home" ? "Home" : "Away";
}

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
  return matches.filter((m) => !isPlayed(m) && !m.state && m.date < today).sort((a, b) => b.date.localeCompare(a.date));
}

export const latestResult = (matches: Match[] = season) => results(matches)[0];
export const nextFixture = (matches: Match[] = season, today: string = ukToday()) => upcoming(matches, today).find((m) => !m.state);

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
