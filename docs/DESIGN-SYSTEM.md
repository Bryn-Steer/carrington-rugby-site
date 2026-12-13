# Design system (v4)

v4 applies Xorify's established language (as measured on xorify.com, the Neaten site and Blackstar) to Carrington: one typeface, one continuous light page, dark content in inset rounded panels, rounded photography, pill buttons and quiet, consistent motion. Tokens live in `app/globals.css` under `@theme` and `:root`.

## Layout

| Token | Value | Use |
|---|---|---|
| `--container` | 1320px | Content width |
| `--gutter` | `clamp(20px, 5vw, 64px)` | Page margin |
| `--section` | `clamp(80px, 4.5vw + 52px, 144px)` | Vertical space between sections (`.section`) |
| `--inset` | `clamp(8px, 1.1vw, 16px)` | Gap between a panel and the viewport edge |
| `--panel-radius` | `clamp(20px, 2.2vw, 32px)` | Hero and panel corners |
| `--header-h` | 72px, 80px from 64rem | Sticky header |

- `.frame` is the only container. Everything aligns to its edge, including content inside panels.
- `.panel` is an inset rounded block (`bg-navy` with `on-dark`, or `bg-sand`). Panels separate sections by colour, so there are no divider lines between sections.
- Twelve columns from `lg`; the usual split is heading in 4–5 columns, content in 7 starting at column 6 or 8.
- Pages end on paper before the footer panel, so two dark panels never touch.

## Colour

Paper `#f6f3ee` page, ink `#0d1626` text, navy `#111d33` panels, sand `#ece6dc` quiet tint, white cards and forms. Red `#c8140f` is the action colour (buttons, eyebrow dot); `red-deep` for red text on light. Gold appears only as small accents on navy. Muted text is `muted` on light and `mist` on dark (`.on-dark .text-muted` maps automatically).

## Typography

One family: **Inter Tight** (SIL Open Font License, via `next/font`). Weight 600 for headings, 500 for statements, 400 for text.

| Utility | Size | Use |
|---|---|---|
| `text-display` | 2.6 → 5.75rem | Homepage hero only |
| `text-h1` | 2.4 → 4.5rem | Page titles |
| `text-h2` | 2 → 3.4rem | Section headings |
| `text-h3` | 1.3 → 1.6rem | Item headings and values |
| `text-statement` | 1.5 → 2.4rem | One large sentence per page at most |
| `text-lead` / `text-body` / `text-small` | 1.075–1.25 / 1.0625 / 0.9375rem | Text |
| `.eyebrow` | 0.75rem, 0.14em tracking, red dot | Section labels |

## Components

- **Buttons:** `ButtonLink` / `Button`, pill-shaped, variants `red`, `ink`, `white`, `outline`, `glass` (on photos), sizes `md` and `sm`. Arrow nudges on hover.
- **Links:** `TextLink`, underlined with an arrow.
- **Photos:** `Picture` (rounded 20px, optional caption, reveals with a gentle clip). Photos are never cropped diagonally or overlapped; each page uses each photo once.
- **Page structure:** `PageHeader` (breadcrumb, h1, intro, optional wide photo), `SectionHead` (`stack`, `split`, `row`).
- **Content:** `FactGrid` (labelled values on hairlines), `Rows` (list with arrow badges), `SeasonFixtures`, `ResultsTable`, `StoryCard`, `StoryRow`.
- **Forms:** white rounded card, 12px inputs, focus ring in red.

## Motion

One curve, `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`. Hover 200ms, UI 420ms, text 800ms, photos 1100ms, 70ms stagger. Text rises 18px and fades; photos unclip from 6% inset and settle from 1.1 scale. The hero lines rise once on load. Nothing hijacks scrolling and nothing causes layout shift (CLS 0).

The page is complete without motion: content is visible until JavaScript confirms it can animate (with a 4s failsafe), and `prefers-reduced-motion` turns it off entirely.

## Reviewing unconfirmed content

In development, add `?review` to any URL to outline every fact awaiting club confirmation; hover for its source. Unconfirmed facts never appear in production.
