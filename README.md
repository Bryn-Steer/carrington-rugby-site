# Carrington RUFC website (v3)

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

## Editing content

All club information lives in **`content/`**. Edit it there, not in the page files.

| File | Contains |
|---|---|
| `content/club.ts` | Training times and venue, matchday info, contact details, social links, officials, honours, navigation |
| `content/fixtures.ts` | Upcoming fixtures and the results archive |
| `content/news.ts` | News articles and match reports |
| `content/sponsors.ts` | Sponsors and affiliations |
| `content/photos.ts` | The photo registry: file, size, alt text and focal point |

Each fact has a `status`:

- `verified`: published by the club on its own channels.
- `existing`: carried over from v1; shown, but awaiting sign-off.
- `unconfirmed`: hidden from production builds.

In development, anything not verified is outlined and its source shows on hover. See `docs/CONTENT-TO-CONFIRM.md`.

**Adding a fixture:** add an object to `upcomingFixtures` in `content/fixtures.ts`. It appears on the homepage and Fixtures page, with structured data, automatically.

**Adding a news article:** add an object to `articles` in `content/news.ts`. Its page, listing card, sitemap entry and metadata are generated for you.

**Adding a photo:** put the untouched original in `assets-src/photos/`, add it to `scripts/grade-photos.py` and run `python3 scripts/grade-photos.py` (needs Pillow). This applies the house grade and writes the web version to `public/images/club/`. Then register it in `content/photos.ts` with descriptive alt text and a focal point.

## Project structure

```
app/            Routes (one folder per page), layout, sitemap, robots, manifest; concepts/ holds the v3 concept prototypes (dev only, 404 in production)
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

## Documentation

- `docs/XORIFY-CREATIVE-DIRECTION.md`: v3 creative direction, concepts, systems, QA results and outstanding items.
- `docs/AUDIT.md`: recovery, the v1 audit, v2 creative direction, and measured results.
- `docs/CONTENT-TO-CONFIRM.md`: what the club needs to check before launch.
- `docs/PHOTOGRAPHY-SHOT-LIST.md`: photography to commission.
- `docs/DEPLOYMENT-CHECKLIST.md`: how to release on Vercel.
- `docs/REDIRECTS.md`: v1 URL mapping.
- `docs/DESIGN-SYSTEM.md`: tokens, components and principles.
