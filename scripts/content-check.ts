/**
 * Lists every piece of content that is not yet verified with the club.
 * Run with `npm run content:check`. Exits 0: this is a report, not a gate.
 * Use `--strict` to fail (exit 1) while anything is still "unconfirmed",
 * e.g. as a pre-launch check.
 */
import { contact, honours, matchday, officials, socials, teams, training } from "../content/club";
import { homeGround, resultsArchive, season } from "../content/fixtures";
import { articles } from "../content/news";
import { partners } from "../content/sponsors";
import type { Sourced } from "../lib/verification";

type Row = { area: string; item: string } & Sourced;

const rows: Row[] = [
  ...Object.entries(training).map(([k, f]) => ({ area: "Training", item: `${k}: ${f.value}`, ...f })),
  ...Object.entries(matchday).map(([k, f]) => ({ area: "Matchday", item: `${k}: ${f.value}`, ...f })),
  ...Object.entries(contact).map(([k, f]) => ({ area: "Contact", item: `${k}: ${f.value || "(none)"}`, ...f })),
  ...socials.map((s) => ({ area: "Social", item: `${s.label} ${s.handle}`, ...s })),
  ...officials.map((o) => ({ area: "Officials", item: `${o.role}: ${o.name}`, ...o })),
  ...honours.map((h) => ({ area: "Honours", item: `${h.season} ${h.title}`, ...h })),
  ...teams.map((t) => ({ area: "Teams", item: t.name, ...t })),
  ...partners.map((p) => ({ area: "Sponsors", item: `${p.name} (${p.role})`, ...p })),
  ...articles.map((a) => ({ area: "News", item: a.title, ...a })),
  { area: "Matchday", item: `home ground: ${homeGround.name}`, ...homeGround },
  ...[...season, ...resultsArchive].map((m) => ({ area: "Fixtures", item: `${m.date} v ${m.opponent}`, ...m })),
];

const pending = rows.filter((r) => r.status !== "verified" || r.note);
const order = { unconfirmed: 0, existing: 1, verified: 2 } as const;
pending.sort((a, b) => order[a.status] - order[b.status] || a.area.localeCompare(b.area));

console.log(`\nContent verification: ${rows.filter((r) => r.status === "verified").length}/${rows.length} items verified.\n`);
for (const r of pending) {
  const tag = r.status === "unconfirmed" ? "HIDDEN IN PRODUCTION" : r.status === "existing" ? "shown, needs confirming" : "verified, one detail to check";
  console.log(`- [${r.area}] ${r.item}\n    ${tag}. Source: ${r.source}${r.note ? `\n    Check: ${r.note}` : ""}`);
}
console.log("");

if (process.argv.includes("--strict") && pending.some((r) => r.status === "unconfirmed")) process.exit(1);
