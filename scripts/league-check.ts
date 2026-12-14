/**
 * Compares content/data/season-2026-27.json with the league's published page.
 *
 *   npm run league:check                  report only (default)
 *   npm run league:check -- --write       also write the proposed update, with a log entry
 *   --file page.html                      read a saved copy instead of fetching
 *   --report out.md                       write the report as Markdown (for a pull request)
 *   --by "Name"                           who or what ran the check, for the log
 *   --strict                              exit 1 when there are changes
 *
 * Exit codes: 0 ok, 1 changes found (--strict only), 2 the league page could not be read.
 * Nothing here publishes: a written update still goes through review and deployment.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { seasonData, ukToday } from "../content/fixtures";
import { compareSeason, openQuestions, type Change } from "../lib/league-sync";
import { clubMatches, parseLeaguePage } from "../lib/nowirul";

const DATA = "content/data/season-2026-27.json";
const arg = (flag: string) => {
  const i = process.argv.indexOf(flag);
  return i > 0 ? process.argv[i + 1] : undefined;
};

async function main() {
  const file = arg("--file");
  const html = file
    ? readFileSync(file, "utf8")
    : await fetch(seasonData.competition.url, { headers: { "User-Agent": "Carrington RUFC website league check (carringtonrugby.com)" } }).then((r) => {
        if (!r.ok) throw new Error(`The league page returned ${r.status}.`);
        return r.text();
      });

  const page = parseLeaguePage(html);
  const ours = clubMatches(page.matches, seasonData.competition.club);
  // Never propose changes from a page we could not read properly.
  if (page.table.length < 4 || ours.length < seasonData.matches.length / 2) {
    throw new Error(`Could not read the league page (${page.table.length} table rows, ${ours.length} Carrington matches). Its layout may have changed; nothing was proposed.`);
  }

  const today = ukToday();
  const { changes, updated } = compareSeason(seasonData, page, today);
  const questions = openQuestions(updated);
  const report = toMarkdown(changes, questions, today);
  console.log(report);

  if (arg("--report")) writeFileSync(arg("--report")!, report);
  if (process.argv.includes("--write") && changes.length) {
    updated.log = [...seasonData.log, { date: today, by: arg("--by") ?? "Manual check", source: seasonData.competition.url, changes: changes.map((c) => c.text) }];
    writeFileSync(DATA, JSON.stringify(updated, null, 2) + "\n");
    console.log(`Wrote the proposed update to ${DATA}. Review it, run npm run check, then deploy.`);
  }
  if (process.argv.includes("--strict") && changes.length) process.exit(1);
}

function toMarkdown(changes: Change[], questions: string[], today: string) {
  const c = seasonData.competition;
  const lines = [`## ${c.fullName}: league check, ${today}`, "", `Source: [the league's page](${c.url}).`, ""];
  if (!changes.length) lines.push("**No changes.** The site matches the league's published results, fixtures and table.");
  else {
    lines.push(`**${changes.length} change(s) proposed:**`, "");
    for (const ch of changes) lines.push(`- ${ch.attention ? "⚠️ " : ""}${ch.text}`);
    if (changes.some((ch) => ch.attention)) lines.push("", "⚠️ = needs a person's judgement before publishing.");
  }
  if (questions.length) {
    lines.push("", "**Open questions (shown on the site as “Venue tbc” until resolved):**", "");
    for (const q of questions) lines.push(`- ${q}`);
  }
  lines.push(
    "",
    "Before merging: check any new result against the club's own posts, add kick-off times only where the club has announced them, and resolve the ⚠️ items. Merging to `main` publishes.",
    "",
  );
  return lines.join("\n");
}

main().catch((e) => {
  console.error(e.message);
  process.exit(2);
});
