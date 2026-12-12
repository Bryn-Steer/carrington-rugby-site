import type { Sourced } from "@/lib/verification";

export interface Match extends Sourced {
  /** ISO date, e.g. "2026-09-05" */
  date: string;
  kickoff?: string;
  opponent: string;
  venue: "home" | "away";
  competition: string;
  /** Present once played. */
  score?: { carrington: number; opponent: number };
  /** Non-score outcomes such as walkovers. */
  outcomeNote?: string;
  outcome?: "W" | "L" | "D";
  reportSlug?: string;
}

/**
 * Upcoming fixtures. None can be verified for the 2026/27 season yet, so this
 * list is intentionally empty and the site shows a clear "fixtures to follow"
 * state. Add matches here as the fixture secretary confirms them.
 */
export const upcomingFixtures: Match[] = [];

/**
 * Results archive. Verified from the club's Pitchero data (Halbro North West
 * Leagues, Division 3 South, 2018/19). These are the most recent results the
 * club has published online.
 */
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

export function formatMatchDate(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short", year: "numeric" }) {
  return new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "Europe/London" }).format(new Date(`${iso}T12:00:00Z`));
}

/**
 * Where to check fixtures while this site has none confirmed. Only channels
 * the club itself runs or has published through.
 */
export const fixtureSources: ({ label: string; href: string; note: string } & Sourced)[] = [
  { label: "Carrington on Pitchero", href: "https://www.pitchero.com/clubs/carrington1", note: "The club’s results archive and older news", status: "verified", source: "Club’s own Pitchero site" },
];
