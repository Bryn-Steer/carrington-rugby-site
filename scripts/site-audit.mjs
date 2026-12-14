#!/usr/bin/env node
/**
 * Site audit: the release gate for carringtonrugby.com.
 *
 *   node scripts/site-audit.mjs [baseUrl] [--report out.md] [--canonical https://www.carringtonrugby.com]
 *
 * Runs against any running copy of the site (a local `next start`, a Vercel
 * preview or production) and fails if any of these regress:
 *
 *  - XML sitemap: valid, absolute canonical URLs, every URL returns 200
 *  - robots.txt references the sitemap
 *  - every page: unique title and description, one h1, canonical, Open Graph
 *  - internal links and legacy redirects resolve
 *  - axe-core WCAG 2.2 A/AA rules (desktop and 390px mobile)
 *  - no horizontal overflow at 320px (400% zoom equivalent) and 390px
 *  - no console errors or Content Security Policy violations
 *  - no cookies or browser storage on load (the cookie notice depends on it)
 *  - no third-party requests on load
 *  - reduced motion turns motion off; the site renders without JavaScript
 *  - only the club's confirmed email address is linked
 *  - required security headers are present
 *  - JavaScript budget on the home page
 *
 * Chrome: set CHROME_PATH, otherwise the usual macOS and Linux locations are tried.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import puppeteer from "puppeteer-core";

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const base = (args.find((a) => /^https?:\/\//.test(a) && a !== flag("--canonical")) || "http://localhost:3000").replace(/\/$/, "");
const canonicalBase = (flag("--canonical") || "https://www.carringtonrugby.com").replace(/\/$/, "");
const reportPath = flag("--report");

const CONFIRMED_EMAIL = "carringtonrufc@gmail.com";
/** Official third-party addresses the site may link to (published by those organisations). */
const OFFICIAL_EMAILS = ["safeguarding@rfu.com"];
const JS_BUDGET_KB = 260; // compressed JavaScript on the home page
const REQUIRED_HEADERS = ["content-security-policy", "x-content-type-options", "referrer-policy", "permissions-policy", "x-frame-options", "cross-origin-opener-policy"];
const LEGACY_REDIRECTS = {
  "/blog": "/news",
  "/blog-single": "/news/your-first-rugby-session",
  "/event": "/fixtures",
  "/homev2": "/",
};

const chrome = process.env.CHROME_PATH || [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium-browser",
].find((p) => existsSync(p));
if (!chrome) { console.error("Chrome not found: set CHROME_PATH"); process.exit(2); }

const failures = [];
const notes = [];
const fail = (where, what) => failures.push(`${where}: ${what}`);

/* ------------------------------------------------------------ sitemap, robots */
const smRes = await fetch(`${base}/sitemap.xml`);
const sm = await smRes.text();
if (smRes.status !== 200) fail("/sitemap.xml", `status ${smRes.status}`);
if (!/^<\?xml[^>]+\?>\s*<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/.test(sm)) fail("/sitemap.xml", "not a sitemaps.org urlset");
if ((sm.match(/<url>/g) || []).length !== (sm.match(/<\/url>/g) || []).length) fail("/sitemap.xml", "unbalanced <url> elements");
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length < 10) fail("/sitemap.xml", `only ${locs.length} URLs`);
for (const loc of locs) {
  if (!loc.startsWith(`${canonicalBase}`)) fail("/sitemap.xml", `non-canonical URL ${loc}`);
  if (loc !== canonicalBase && loc.endsWith("/")) fail("/sitemap.xml", `trailing slash ${loc}`);
}
for (const m of sm.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) if (Number.isNaN(Date.parse(m[1]))) fail("/sitemap.xml", `bad lastmod ${m[1]}`);
const paths = locs.map((l) => l.slice(canonicalBase.length) || "/").filter((p) => !process.env.AUDIT_ONLY || p === process.env.AUDIT_ONLY);

const robots = await (await fetch(`${base}/robots.txt`)).text();
if (!robots.includes(`Sitemap: ${canonicalBase}/sitemap.xml`)) fail("/robots.txt", "does not reference the canonical sitemap");

for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
  const r = await fetch(base + from, { redirect: "manual" });
  const loc = r.headers.get("location") || "";
  if (r.status !== 308 || new URL(loc, base).pathname !== to) fail(from, `expected 308 to ${to}, got ${r.status} ${loc}`);
}
const missing = await fetch(`${base}/this-page-does-not-exist`);
if (missing.status !== 404) fail("404 page", `status ${missing.status} (soft 404)`);

/* ------------------------------------------------------------------- headers */
const home = await fetch(`${base}/`);
for (const h of REQUIRED_HEADERS) if (!home.headers.get(h)) fail("headers", `missing ${h}`);
const csp = home.headers.get("content-security-policy") || "";
for (const d of ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "frame-ancestors 'none'", "form-action 'self'"]) if (csp && !csp.includes(d)) fail("headers", `CSP lacks ${d}`);
if (/\*/.test(csp.replace(/\*\.vercel\.(app|com)/g, ""))) fail("headers", "CSP has a wildcard source");

/* ---------------------------------------------------------------- page sweep */
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ["--no-sandbox"] });
const titles = new Map();
const descriptions = new Map();
const internal = new Set();
const axeTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const results = [];

const settle = (ms = 1200) => new Promise((r) => setTimeout(r, ms));
const DEBUG = process.env.AUDIT_DEBUG === "1";
let lap = Date.now();
const step = (label) => { if (DEBUG) console.error(`    ${label} ${Date.now() - lap}ms`); lap = Date.now(); };

async function newPage(width, height, mobile) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 });
  return page;
}

async function runAxe(page) {
  await page.evaluate(axeSource);
  return page.evaluate(async (tags) => {
    // Reveal everything first: axe should judge the settled page, not mid-animation.
    document.querySelectorAll("[data-reveal]").forEach((el) => el.setAttribute("data-in", ""));
    await new Promise((r) => setTimeout(r, 1300));
    const r = await window.axe.run(document, { runOnly: { type: "tag", values: tags }, rules: { "target-size": { enabled: true } } });
    window.__axePasses = r.passes.length;
    return r.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 4).map((n) => n.target.join(" ")) }));
  }, axeTags);
}

for (const path of paths) {
  const url = base + path;
  const started = Date.now();
  const row = { path };
  for (let attempt = 1; attempt <= 2; attempt++) {
    let page;
    try {
      page = await newPage(1440, 900, false);
      const errors = [];
      const thirdParty = new Set();
      page.on("console", (m) => { if (m.type() === "error" || /Content Security Policy/.test(m.text())) errors.push(m.text().slice(0, 180)); });
      page.on("pageerror", (e) => errors.push(e.message.slice(0, 180)));
      page.on("request", (r) => { const u = new URL(r.url()); if (/^https?:$/.test(u.protocol) && u.origin !== new URL(base).origin) thirdParty.add(u.host); });
      const res = await page.goto(url, { waitUntil: "load", timeout: 90000 });
      await settle();
      step("desktop load");
      if (res.status() !== 200) fail(path, `status ${res.status()}`);
      if (res.request().redirectChain().length) fail(path, "listed in the sitemap but redirects");

      const meta = await page.evaluate(() => ({
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.content || "",
        canonical: document.querySelector('link[rel="canonical"]')?.href || "",
        robots: document.querySelector('meta[name="robots"]')?.content || "",
        h1: document.querySelectorAll("h1").length,
        headings: [...document.querySelectorAll("h1,h2,h3,h4")].map((h) => Number(h.tagName[1])),
        og: ["og:title", "og:description", "og:image", "og:url"].filter((p) => !document.querySelector(`meta[property="${p}"]`)),
        lang: document.documentElement.lang,
        motion: document.documentElement.classList.contains("motion"),
        links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
        mailto: [...document.querySelectorAll('a[href^="mailto:"]')].map((a) => a.getAttribute("href").slice(7).split("?")[0].toLowerCase()),
        blankNoRel: [...document.querySelectorAll('a[target="_blank"]')].filter((a) => !/noopener/.test(a.rel)).map((a) => a.href),
        jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { JSON.parse(s.textContent); return true; } catch { return false; } }),
      }));
      const canonical = canonicalBase + (path === "/" ? "" : path);
      if (meta.canonical.replace(/\/$/, "") !== canonical) fail(path, `canonical ${meta.canonical}`);
      if (/noindex/.test(meta.robots)) fail(path, "noindex on a sitemap URL");
      if (meta.h1 !== 1) fail(path, `${meta.h1} h1 elements`);
      for (let i = 1; i < meta.headings.length; i++) if (meta.headings[i] - meta.headings[i - 1] > 1) { fail(path, `heading level skips h${meta.headings[i - 1]} → h${meta.headings[i]}`); break; }
      if (meta.og.length) fail(path, `missing ${meta.og.join(", ")}`);
      if (meta.lang !== "en-GB") fail(path, `lang="${meta.lang}"`);
      if (!meta.description || meta.description.length < 50) fail(path, "missing or thin meta description");
      if (meta.jsonld.includes(false)) fail(path, "invalid JSON-LD");
      if (meta.blankNoRel.length) fail(path, `target=_blank without noopener: ${meta.blankNoRel[0]}`);
      for (const m of meta.mailto) if (m !== CONFIRMED_EMAIL && !OFFICIAL_EMAILS.includes(m)) fail(path, `unconfirmed email linked: ${m}`);
      if (titles.has(meta.title)) fail(path, `duplicate title with ${titles.get(meta.title)}`); else titles.set(meta.title, path);
      if (descriptions.has(meta.description)) fail(path, `duplicate description with ${descriptions.get(meta.description)}`); else descriptions.set(meta.description, path);
      for (const href of meta.links) {
        if (!href || /^(mailto:|tel:|https?:\/\/(?!(www\.)?carringtonrugby\.com))/.test(href) || href.startsWith("#")) continue;
        internal.add(new URL(href, canonicalBase).pathname);
      }

      const storage = await page.evaluate(() => ({ ls: Object.keys(localStorage), ss: Object.keys(sessionStorage), cookie: document.cookie }));
      const cookies = await page.browserContext().cookies();
      if (cookies.length || storage.cookie) fail(path, `cookies set on load: ${cookies.map((c) => c.name).join(", ") || storage.cookie}`);
      if (storage.ls.length || storage.ss.length) fail(path, `browser storage on load: ${[...storage.ls, ...storage.ss].join(", ")}`);
      if (thirdParty.size) fail(path, `third-party requests: ${[...thirdParty].join(", ")}`);

      step("checks");
      const violations = await runAxe(page);
      step("axe");
      for (const v of violations) fail(path, `axe ${v.id} (${v.impact}): ${v.help} → ${v.nodes.join(" | ")}`);
      if (errors.length) fail(path, `console: ${errors[0]}`);
      row.axe = violations.length;
      row.axePasses = await page.evaluate(() => window.__axePasses);
      if (!row.axePasses) fail(path, "axe did not run");
      await page.close();

      // Mobile 390px and 320px (WCAG reflow), with axe again at 390.
      for (const width of [390, 320]) {
        const m = await newPage(width, 800, true);
        await m.goto(url, { waitUntil: "load", timeout: 90000 });
        await settle();
        step(`load ${width}`);
        const overflow = await m.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (overflow > 1) fail(path, `horizontal overflow of ${overflow}px at ${width}px`);
        if (width === 390) for (const v of await runAxe(m)) fail(`${path} @390`, `axe ${v.id} (${v.impact}): ${v.help} → ${v.nodes.join(" | ")}`);
        await m.close();
        step(`done ${width}`);
      }
      break;
    } catch (e) {
      await page?.close().catch(() => {});
      if (attempt === 2) fail(path, `could not audit: ${e.message.slice(0, 120)}`);
    }
  }
  results.push(row);
  console.error(`  ${path} ${((Date.now() - started) / 1000).toFixed(1)}s`);
}

/* Internal links that are not in the sitemap must still resolve. */
for (const p of internal) {
  if (paths.includes(p)) continue;
  const r = await fetch(base + p, { redirect: "manual" });
  if (r.status >= 400) fail("links", `broken internal link ${p} (${r.status})`);
  else if (r.status >= 300) notes.push(`internal link ${p} redirects (${r.status})`);
}
/* Orphans: sitemap pages no page links to. */
for (const p of paths) if (p !== "/" && !internal.has(p)) notes.push(`not linked from any page: ${p}`);

/* Reduced motion, no-JS rendering and the JavaScript budget, on the home page. */
{
  const p = await newPage(1440, 900, false);
  await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await p.goto(`${base}/`, { waitUntil: "load" });
  await settle();
  if (await p.evaluate(() => document.documentElement.classList.contains("motion"))) fail("reduced motion", "motion still enabled when reduced motion is requested");
  const running = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.effect?.getComputedTiming().iterations === Infinity).length);
  if (running) fail("reduced motion", `${running} infinite animations still running`);
  await p.close();

  const nojs = await newPage(1440, 900, false);
  await nojs.setJavaScriptEnabled(false);
  await nojs.goto(`${base}/membership`, { waitUntil: "load" });
  const visible = await nojs.evaluate(() => {
    const h1 = document.querySelector("h1");
    const r = h1?.getBoundingClientRect();
    return { h1: Boolean(h1 && r.height > 0 && getComputedStyle(h1).opacity !== "0"), mail: Boolean(document.querySelector('a[href^="mailto:"]')), nav: document.querySelectorAll("footer nav a").length };
  });
  if (!visible.h1 || !visible.mail || visible.nav < 5) fail("no JavaScript", `page incomplete without JS: ${JSON.stringify(visible)}`);
  await nojs.close();

  const perf = await newPage(390, 844, true);
  await perf.goto(`${base}/`, { waitUntil: "load" });
  await settle(2500);
  const kb = await perf.evaluate(() => Math.round(performance.getEntriesByType("resource").filter((e) => /\.js(\?|$)/.test(e.name)).reduce((t, e) => t + (e.transferSize || e.encodedBodySize), 0) / 1024));
  notes.push(`home page JavaScript: ${kb} KB transferred (compressed)`);
  if (kb > JS_BUDGET_KB) fail("performance budget", `home page JavaScript ${kb} KB > ${JS_BUDGET_KB} KB`);
  await perf.close();
}

await browser.close();

/* -------------------------------------------------------------------- report */
const lines = [
  `# Site audit: ${base}`,
  "",
  `${paths.length} pages from the sitemap, ${internal.size} internal link targets, checked ${new Date().toISOString()}.`,
  "",
  failures.length ? `## ${failures.length} failure${failures.length === 1 ? "" : "s"}` : "## No failures",
  ...failures.map((f) => `- ${f}`),
  "",
  notes.length ? "## Notes" : "",
  ...notes.map((n) => `- ${n}`),
  "",
  `axe rules passed per page: ${results.map((r) => `${r.path} ${r.axePasses ?? "?"}`).join(", ")}`,
];
const report = lines.join("\n");
console.log(report);
if (reportPath) writeFileSync(reportPath, report + "\n");
process.exit(failures.length ? 1 : 0);
