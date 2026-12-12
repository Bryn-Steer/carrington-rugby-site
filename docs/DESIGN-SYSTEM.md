# Design system

Tokens live in `app/globals.css` under `@theme` and are available as Tailwind utilities (`bg-navy`, `text-scarlet`, `text-title`, `py-section` and so on).

## Colour

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `scarlet` | #D11F1A | Primary buttons, accents, the Join band | White text 5.35:1 |
| `scarlet-deep` | #A8140F | Hover and error text | White text 7.58:1 |
| `gold` | #F6C415 | CTAs on dark backgrounds, highlights | Navy text 9.92:1 |
| `navy` | #12203A | Body text and dark surfaces | On white 16.2:1 |
| `chalk` | #EEF0F3 | Quiet section backgrounds | Navy text 14.2:1 |
| `mist` | #C9D0DC | Secondary text on navy | 10.5:1 |
| `slate` | #4B5670 | Secondary text on white or chalk | 7.3:1 / 6.4:1 |

Never set gold text on scarlet (3.27:1). The pairing is for graphics only, in the `.halves` split.

## Type

- **Display:** Big Shoulders 800 and 900, uppercase, optical size 72. Sizes: `text-mega` (hero), `text-display` (page titles), `text-title` (section titles), `text-heading` (sub-sections).
- **Body:** Archivo 400 and 600 at 17px with 1.6 line height. `text-lede` for standfirsts. `.kicker` for small labels: Archivo condensed, sentence case, never tracked-out capitals.
- Measure: body copy is capped at about 38–45rem.

## Signature motif

`.halves` is the crest's diagonal red-and-gold split. Use it as a thin bar (8–12px) where photography meets content, or as a small marker. Never use it as a background wash or on more than two or three elements per screen.

## Components

| Component | File | Notes |
|---|---|---|
| `ButtonLink` / `Button` | `components/ui.tsx` | Square corners. Variants: scarlet, gold, navy, outline-light, outline-dark |
| `Photo` | `components/ui.tsx` | Wraps `next/image` with alt text and focal point from `content/photos.ts` |
| `SectionHead` | `components/ui.tsx` | One display heading plus an optional standfirst |
| `PageHero` | `components/blocks.tsx` | Inner-page header with photo, breadcrumb and halves bar |
| `TrainingFacts` | `components/blocks.tsx` | When, where, cost and what to bring, from `content/club.ts` |
| `FixtureBoard` / `ResultsArchive` | `components/blocks.tsx` | Driven by `content/fixtures.ts` |
| `NewsCard` | `components/blocks.tsx` | Lead and small sizes; the whole card is clickable |
| `JoinBand` | `components/blocks.tsx` | Closing call to action on most pages |
| `EnquiryForm` | `components/EnquiryForm.tsx` | Validation in `lib/enquiry.ts` |
| `Confirm` | `components/Confirm.tsx` | Hides unconfirmed facts in production and outlines them in development |

## Principles

1. Photography of real club members first; never stock imagery or AI-generated people.
2. One bold move per section; everything else stays quiet.
3. Say exactly when, where and what it costs. Specific beats clever.
4. Square, solid, high contrast, like the kit.
