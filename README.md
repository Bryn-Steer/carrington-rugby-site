# Carrington RUFC website (v5)

The website of Carrington RUFC, "the Pigs": grassroots rugby union in Carrington, Greater Manchester, since 1957.

Designed and built by Xorify with Next.js 16, React 19, TypeScript and Tailwind CSS 4. Every page is statically generated and deploys to Vercel with no extra services.

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000, with unconfirmed content outlined
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build on port 3000 |
| `npm run check` | Type-check, lint, unit tests and content report |
| `npm run content:check` | List every fact still awaiting club confirmation (`-- --strict` to fail on hidden items) |
| `node scripts/site-audit.mjs <url>` | Release audit of a running site: sitemap, links, metadata, headers, WCAG 2.2 AA (axe-core), reflow, reduced motion, no cookies or trackers (see `docs/MAINTENANCE.md`) |
| `node scripts/secret-scan.mjs` | Fail on credentials or personal phone numbers in tracked files |

## Editing content

All club information lives in **`content/`**. Edit it there, not in the page files.

| File | Contains |
|---|---|
| `content/club.ts` | Training times and venue, matchday info, contact details, social links, officials, honours, navigation |
| `content/data/season-2026-27.json` | The 2026/27 season: league results, fixtures, table, club announcements and update log (read by `content/fixtures.ts`) |
| `content/news.ts` | News articles and match reports |
| `content/sponsors.ts` | Sponsors and affiliations |
| `content/photos.ts` | The photo registry: file, size, alt text and focal point |

Each fact has a `status`:

- `verified`: published by the club on its own channels.
- `existing`: carried over from v1; shown, but awaiting sign-off.
- `unconfirmed`: hidden from production builds.

In development, add `?review` to any URL to outline everything not verified; its source shows on hover. See `docs/CONTENT-TO-CONFIRM.md`.

**After a match:** run `npm run league:check`, review the proposed changes, then `npm run league:check -- --write` to apply them to `content/data/season-2026-27.json` with a dated log entry, and deploy. The homepage works out the latest result and the next fixture from the date by itself. See `docs/FIXTURES.md`.

**Adding a news article:** add an object to `articles` in `content/news.ts`. Its page, listing card, sitemap entry and metadata are generated for you.

**Photography:** see `docs/PHOTOGRAPHY.md` for the inventory, the pipeline (`python3 scripts/grade-photos.py`, needs Pillow) and the composition rules (focal points, portrait crops, tight-headroom stages). Camera originals stay local in `assets-src/originals/` (git-ignored; the repo is public).

## Project structure

```
app/            Routes (one folder per page), layout, sitemap, robots, manifest
components/     Shared blocks, form, Find your place, UI primitives; site/ holds header, menu, footer and reveal observer
content/        Club data (edit here)
lib/            SEO helpers, enquiry validation, verification rules
public/         Images, crest and icons, Open Graph image
tests/          Vitest unit tests
scripts/        content-check report, photo grading pipeline
assets-src/     Untouched source photographs (not served)
docs/           Audit, content checklist, shot list, deployment, redirects, design system, screenshots
legacy/         The original v1 Create React App site, preserved for reference (not built)
```

## Environment variables

Copy `.env.example` to `.env.local`. None of the variables are secret, and none are needed to run locally.

- `NEXT_PUBLIC_SITE_URL`: canonical URL (default `https://www.carringtonrugby.com`).
- `NEXT_PUBLIC_FORM_ENDPOINT`: optional JSON form endpoint. Without it, forms open the visitor's email app.
- `NEXT_PUBLIC_SHOW_UNCONFIRMED`: set to `true` to show unconfirmed content in a production build (for preview deploys only).
- `NEXT_PUBLIC_SHOW_DRAFTS`: set to `true` to render draft policy pages (`/terms`, `/inclusion`) for committee review. They 404 in production until marked published in `content/routes.ts`.
- `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`: optional search-engine ownership tokens (HTML tag method).

Pages are listed once, in `content/routes.ts`: the XML sitemap, the visitor sitemap at `/sitemap` and the footer's policy links are generated from it, and a test fails if a page is missing from it.

## Documentation

- `docs/SECURITY.md`: security headers, CSP rationale and known issues.
- `docs/MAINTENANCE.md`: automated checks, the maintenance schedule, search-engine verification and recovery.
- `docs/DESIGN-SYSTEM.md`: v5 "The Pigs" identity: colour, type, brand components, layout and motion.
- `docs/FIXTURES.md`: where match data comes from, updating it after each game, and automatic updates.
- `docs/NOWIRUL-PERMISSION-REQUEST.md`: draft email asking the league for permission to automate (not sent).
- `docs/PHOTOGRAPHY.md`: photo inventory, enhancement pipeline and composition rules.
- `docs/RELEASE.md`: production release record and rollback instructions.
- `docs/XORIFY-CREATIVE-DIRECTION.md`: the v3 report, kept for history (superseded by v4).
- `docs/AUDIT.md`: recovery, the v1 audit, v2 creative direction, and measured results.
- `docs/CONTENT-TO-CONFIRM.md`: what the club needs to check before launch.
- `docs/PHOTOGRAPHY-SHOT-LIST.md`: photography to commission.
- `docs/DEPLOYMENT-CHECKLIST.md`: how to release on Vercel.
- `docs/REDIRECTS.md`: v1 URL mapping.
