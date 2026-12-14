/**
 * Compares the season file (content/data/season-2026-27.json) with what the
 * league has published, and proposes an updated file. Pure: no network, no
 * disk. Used by scripts/league-check.ts, locally or in GitHub Actions.
 *
 * What it changes in the proposal (league facts only):
 *   results and scores, walkovers, dates, home/away as listed, postponements
 *   and cancellations, new fixtures, the league table.
 * What it never changes: the club's announcements (kick-offs, posts) and open
 * queries. Disagreements between the club and the league are reported for a
 * person to resolve, never settled automatically.
 */
import type { SeasonData, StoredMatch } from "@/content/fixtures";
import { clubMatches, type LeagueMatch, type LeagueRow } from "./nowirul";

export type ChangeKind = "result" | "correction" | "date" | "venue" | "state" | "new-fixture" | "missing" | "table" | "conflict";

export interface Change {
  kind: ChangeKind;
  text: string;
  /** Needs a person's judgement before publishing, beyond the normal review. */
  attention?: boolean;
}

const score = (m: { score?: { carrington: number; opponent: number }; walkover?: boolean; outcome?: string }) =>
  m.walkover ? `walkover (${m.outcome === "W" ? "won" : "lost"})` : m.score ? `${m.score.carrington}–${m.score.opponent}` : "no result";

const day = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function compareSeason(current: SeasonData, page: { table: LeagueRow[]; matches: LeagueMatch[] }, today: string) {
  const changes: Change[] = [];
  const theirs = clubMatches(page.matches, current.competition.club);
  const stored = current.matches.map((m) => ({ ...m }));
  const paired = new Set<number>();
  const next: StoredMatch[] = [];

  for (const t of theirs) {
    // Same opponent and date; failing that, same opponent and home/away (a rescheduled game).
    let i = stored.findIndex((s, n) => !paired.has(n) && s.opponent === t.opponent && s.date === t.date);
    if (i < 0) i = stored.findIndex((s, n) => !paired.has(n) && s.opponent === t.opponent && s.venue === t.venue && !s.outcome);
    const label = `${t.venue === "home" ? `Carrington v ${t.opponent}` : `${t.opponent} v Carrington`} (${day(t.date)})`;

    if (i < 0) {
      changes.push({ kind: "new-fixture", text: `New on the league site: ${label}${t.outcome ? `, ${score(t)}` : ""}` });
      next.push({
        date: t.date, opponent: t.opponent, venue: t.venue,
        ...(t.score ? { score: t.score } : {}), ...(t.outcome ? { outcome: t.outcome } : {}),
        ...(t.walkover ? { walkover: true } : {}), ...(t.state ? { state: t.state } : {}),
      });
      continue;
    }
    paired.add(i);
    const s = stored[i];
    const m: StoredMatch = { ...s };

    if (s.date !== t.date) {
      changes.push({ kind: "date", text: `Date changed: v ${t.opponent} moved from ${day(s.date)} to ${day(t.date)}`, attention: Boolean(s.club) });
      m.date = t.date;
    }
    if (s.venue !== t.venue) {
      changes.push({ kind: "venue", text: `Home/away changed on the league site: ${label} (was listed as ${s.venue})` });
      m.venue = t.venue;
    }
    if ((t.state ?? null) !== (s.state ?? null)) {
      changes.push({ kind: "state", text: t.state ? `${t.state[0].toUpperCase()}${t.state.slice(1)}: ${label}` : `No longer marked ${s.state}: ${label}` });
      if (t.state) m.state = t.state;
      else delete m.state;
    }
    if (t.outcome && !s.outcome) {
      changes.push({ kind: "result", text: `New result: ${label}, ${score(t)}` });
    } else if (t.outcome && (t.outcome !== s.outcome || score(t) !== score(s))) {
      changes.push({ kind: "correction", text: `Result corrected: ${label}, was ${score(s)}, now ${score(t)}`, attention: true });
    } else if (!t.outcome && s.outcome) {
      changes.push({ kind: "correction", text: `Result removed on the league site: ${label} (was ${score(s)}). Left unchanged here; check with the league.`, attention: true });
    }
    if (t.outcome) {
      m.outcome = t.outcome;
      if (t.score) m.score = t.score; else delete m.score;
      if (t.walkover) m.walkover = true; else delete m.walkover;
    }
    if (s.venue !== t.venue && m.club?.venue && m.club.venue !== m.venue) {
      changes.push({ kind: "conflict", text: `Club and league now disagree: ${label}. League: ${m.venue}; club post of ${m.club.posted}: ${m.club.venue}. Will show as “Venue tbc”.`, attention: true });
    }
    next.push(m);
  }

  stored.forEach((s, n) => {
    if (paired.has(n)) return;
    changes.push({ kind: "missing", text: `No longer on the league site: v ${s.opponent} on ${day(s.date)}. Kept here; check whether it was cancelled or rearranged.`, attention: true });
    next.push(s);
  });

  // Table: the league's table reflects every game it has a result for.
  const asOf = page.matches.filter((m) => (m.score || m.walkover) && m.date <= today).map((m) => m.date).sort().at(-1) ?? current.table.asOf;
  const tableChanged = JSON.stringify(page.table) !== JSON.stringify(current.table.rows);
  if (tableChanged) {
    const was = current.table.rows.find((r) => r.team === current.competition.club);
    const now = page.table.find((r) => r.team === current.competition.club);
    changes.push({ kind: "table", text: `League table updated${now ? `: Carrington ${ordinal(now.position)} on ${now.points} points from ${now.played}` : ""}${was ? ` (was ${ordinal(was.position)} on ${was.points} from ${was.played})` : ""}` });
  }

  const updated: SeasonData = {
    ...current,
    checked: today,
    table: tableChanged || asOf !== current.table.asOf ? { asOf, rows: page.table } : current.table,
    matches: next.sort((a, b) => a.date.localeCompare(b.date)),
  };
  return { changes, updated };
}

function ordinal(n: number) {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

/** Club/league disagreements already in the file, so they stay visible until resolved. */
export function openQuestions(data: SeasonData): string[] {
  return data.matches.flatMap((m) => [
    ...(m.club?.venue && m.club.venue !== m.venue ? [`v ${m.opponent} on ${day(m.date)}: league says ${m.venue}, club post of ${m.club.posted} says ${m.club.venue}`] : []),
    ...(m.query ? [`v ${m.opponent} on ${day(m.date)}: ${m.query}`] : []),
  ]);
}
