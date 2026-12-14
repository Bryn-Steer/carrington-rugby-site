/**
 * Compares content/fixtures.ts with the league's published page and lists
 * every difference: new results, changed dates or venues, and table changes.
 * Read-only: it never edits content. Run with `npm run league:check`.
 * `--file page.html` reads a saved copy instead of fetching.
 */
import { readFileSync } from "node:fs";
import { league, leagueTable, season } from "../content/fixtures";
import { clubMatches, parseLeaguePage } from "../lib/nowirul";

async function main() {
  const fileArg = process.argv.indexOf("--file");
  const html = fileArg > 0
    ? readFileSync(process.argv[fileArg + 1], "utf8")
    : await fetch(league.url, { headers: { "User-Agent": "carringtonrugby.com league check" } }).then((r) => {
        if (!r.ok) throw new Error(`League page returned ${r.status}`);
        return r.text();
      });

  const { table, matches } = parseLeaguePage(html);
  const theirs = clubMatches(matches, "Carrington");
  if (!table.length || !theirs.length) throw new Error("Could not read the league page. Its layout may have changed.");

  const diffs: string[] = [];
  const ours = new Map(season.map((m) => [`${m.date}|${m.opponent}`, m]));

  for (const t of theirs) {
    const o = ours.get(`${t.date}|${t.opponent}`);
    const label = `${t.date} v ${t.opponent}`;
    if (!o) { diffs.push(`${label}: on the league site, not on ours`); continue; }
    ours.delete(`${t.date}|${t.opponent}`);
    if (o.venue !== t.venue && !o.note) diffs.push(`${label}: league says ${t.venue}, we say ${o.venue}`);
    if (t.postponed) diffs.push(`${label}: postponed on the league site`);
    if (t.outcome && !o.outcome) diffs.push(`${label}: new result ${t.walkover ? `walkover (${t.outcome})` : `${t.score!.carrington}–${t.score!.opponent} (${t.outcome})`}`);
    else if (t.outcome && o.outcome !== t.outcome) diffs.push(`${label}: outcome ${o.outcome} here, ${t.outcome} on the league site`);
    if (t.score && o.score && (t.score.carrington !== o.score.carrington || t.score.opponent !== o.score.opponent))
      diffs.push(`${label}: score ${o.score.carrington}–${o.score.opponent} here, ${t.score.carrington}–${t.score.opponent} on the league site`);
  }
  for (const [, o] of ours) diffs.push(`${o.date} v ${o.opponent}: on our site, not on the league site (moved or removed?)`);

  for (const t of table) {
    const o = leagueTable.rows.find((r) => r.team === t.team);
    if (!o) diffs.push(`Table: ${t.team} is new`);
    else if (JSON.stringify(o) !== JSON.stringify(t)) diffs.push(`Table: ${t.team} ${o.position}th ${o.points}pts here, ${t.position}th ${t.points}pts on the league site`);
  }

  console.log(`\n${league.fullName}: ${theirs.length} Carrington matches, ${table.length} teams on the league site.`);
  if (!diffs.length) console.log("Everything matches content/fixtures.ts.\n");
  else {
    console.log(`${diffs.length} difference(s). Update content/fixtures.ts (and the table's asOf date):\n`);
    for (const d of diffs) console.log(`- ${d}`);
    console.log("");
  }
  if (process.argv.includes("--strict") && diffs.length) process.exit(1);
}

main().catch((e) => { console.error(e.message); process.exit(2); });
