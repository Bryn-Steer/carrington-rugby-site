/**
 * Flags league matches that have been played but have no result on the site
 * yet, so the manual league check (docs/FIXTURES.md) isn't forgotten.
 * Prints a GitHub Actions warning; never fails the run.
 *   npx tsx scripts/freshness-check.ts
 */
import { awaitingResult, season, seasonData, ukToday } from "../content/fixtures";

const today = ukToday();
const waiting = awaitingResult(season, today);
const lastCheck = seasonData.log.at(-1)?.date ?? seasonData.checked;
const days = Math.round((Date.parse(today) - Date.parse(lastCheck)) / 86_400_000);

console.log(`League data last checked ${lastCheck} (${days} days ago).`);
if (waiting.length) {
  for (const m of waiting) console.log(`::warning::No result yet for ${m.date} v ${m.opponent}. Run npm run league:check.`);
} else console.log("Every played match has a result.");
