/**
 * Reads a NOWIRUL division page (the league's public results, fixtures and
 * table) into plain data. Used by `npm run league:check` to compare the site's
 * content with what the league has published. The site does not fetch the
 * league at runtime: see docs/FIXTURES.md for why.
 */

export interface LeagueRow {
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

export interface LeagueMatch {
  date: string;
  home: string;
  away: string;
  /** Present once played and scored. */
  score?: { home: number; away: number };
  /** "home" or "away" side awarded a walkover. */
  walkover?: "home" | "away";
  /** The league marked the match as not played on this date. */
  state?: "postponed" | "cancelled" | "abandoned";
}

/** League spellings that differ from the names used on this site. */
export const teamAliases: Record<string, string> = {
  "Heaton Moor RUFC 3rd XV Men": "Heaton Moor 3rd XV",
};

const name = (s: string) => teamAliases[s.trim()] ?? s.trim();

const months = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** HTML to trimmed text lines, one table row or paragraph per line. */
export function htmlToLines(html: string): string[] {
  const text = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, "")
    .replace(/<br\s*\/?>|<\/(tr|p|div|li|h\d)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;/g, "'");
  return text.split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
}

export function parseLeaguePage(html: string): { table: LeagueRow[]; matches: LeagueMatch[] } {
  const lines = htmlToLines(html);
  const table: LeagueRow[] = [];
  const seen = new Set<string>();
  const matches: LeagueMatch[] = [];
  let date: string | undefined;

  for (const line of lines) {
    const row = line.match(/^(\d{1,2}) (.+?) (\d+) (\d+) (\d+) (\d+) (\d+) (\d+) (-?\d+) (\d+)$/);
    if (row && !date) {
      const [, pos, team, p, w, d, l, f, a, , pts] = row;
      table.push({ position: +pos, team: name(team), played: +p, won: +w, drawn: +d, lost: +l, pointsFor: +f, pointsAgainst: +a, points: +pts });
      continue;
    }

    const heading = line.match(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{1,2}) (\w+) (\d{4})$/i);
    if (heading) {
      const m = months.indexOf(heading[2].toLowerCase());
      date = m < 0 ? undefined : `${heading[3]}-${String(m + 1).padStart(2, "0")}-${heading[1].padStart(2, "0")}`;
      continue;
    }
    if (!date) continue;

    let match: LeagueMatch | undefined;
    let r: RegExpMatchArray | null;
    if ((r = line.match(/^(.+?) (Home|Away) Walkover (.+)$/))) match = { date, home: name(r[1]), away: name(r[3]), walkover: r[2].toLowerCase() as "home" | "away" };
    else if ((r = line.match(/^(.+?) (Postponed|Cancelled|Canceled|Abandoned|Void) (.+)$/i)))
      match = { date, home: name(r[1]), away: name(r[3]), state: r[2].toLowerCase() === "postponed" ? "postponed" : r[2].toLowerCase() === "abandoned" ? "abandoned" : "cancelled" };
    else if ((r = line.match(/^(.+?) (\d{1,3}) (\d{1,3}) (.+)$/))) match = { date, home: name(r[1]), away: name(r[4]), score: { home: +r[2], away: +r[3] } };
    else if ((r = line.match(/^(.+?) v (.+)$/))) match = { date, home: name(r[1]), away: name(r[2]) };
    else continue;

    // The page repeats each section under several tabs.
    const key = `${match.date}|${match.home}|${match.away}`;
    if (seen.has(key)) continue;
    seen.add(key);
    matches.push(match);
  }
  return { table, matches };
}

/** One club's matches, from that club's point of view. */
export function clubMatches(matches: LeagueMatch[], club: string) {
  return matches
    .filter((m) => m.home === club || m.away === club)
    .map((m) => {
      const home = m.home === club;
      const us = home ? "home" : "away";
      const score = m.score && { carrington: home ? m.score.home : m.score.away, opponent: home ? m.score.away : m.score.home };
      const outcome: "W" | "L" | "D" | undefined = m.walkover
        ? (m.walkover === us ? "W" : "L")
        : score
          ? (score.carrington > score.opponent ? "W" : score.carrington < score.opponent ? "L" : "D")
          : undefined;
      return { date: m.date, opponent: home ? m.away : m.home, venue: us as "home" | "away", score, outcome, walkover: Boolean(m.walkover), state: m.state };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}
