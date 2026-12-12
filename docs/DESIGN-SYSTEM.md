# Design system (v3)

Tokens live in `app/globals.css` under `@theme` and are available as Tailwind utilities (`bg-midnight`, `text-red-deep`, `text-title`, `py-section` and so on). The creative rationale is in `docs/XORIFY-CREATIVE-DIRECTION.md`.

## The signature: the crest's 17° split

The crest divides red from gold along a line that rises 17° from lower left to upper right. That angle is the only graphic device on the site:

- **The Split** (homepage hero): the photograph and midnight divided by a true 17° line, with a 6px gold edge.
- **Slant windows** (`.slant-bl`, `.slant-tr`, `.slant-br` inside a `.slant-host`): one corner of a photograph cut at 17°. `--slant-scale` (0–1) sets how far the cut runs.
- **Motion**: photographs open with a wipe, the menu opens with a slanted edge, and button fills sweep at -17°.
- **`.split-mark`**: the crest split as a small red and gold mark in captions and folios.

Use it for structure, never as decoration: a slant should crop a photograph or define a space.

## Colour

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `midnight` | #0B1322 | Primary dark surface; text on paper | `bone` on it 16.8:1 |
| `navy` / `navy-2` | #15223B / #1F3052 | Raised dark surfaces, empty photo frames | |
| `paper` | #F3EEE4 | Warm editorial surface | `midnight` on it 16.1:1 |
| `paper-2` | #E7E0D2 | Recessed paper (Find your place, safety notes) | `stone` on it 5.4:1 |
| `bone` | #F7F3EC | Text on dark | |
| `red` | #C8140F | Crest red: primary action, accents, large display on paper | On paper 5.1:1; `bone` on red 5.3:1; on midnight 3.15:1 (**large text and graphics only**) |
| `red-deep` | #A3100B | Small red text on paper (labels, links, italic voice) | On paper 6.9:1 |
| `gold` | #EFB300 | Crest gold: sparse detail on dark only | On midnight 9.8:1. **Never on paper** (1.8:1) |
| `stone` | #5C584F | Secondary text on paper | 6.1:1 |
| `fog` | #A2ACBC | Secondary text on midnight | 8.1:1 |
| `fog-2` | #7D889B | Tertiary labels on midnight | 5.2:1 |

Colour distribution: midnight and paper carry the page; red marks the one action per view; gold appears only on dark (accents, honours, the hero's split edge). No section is filled with red or gold.

## Typography

All OFL-licensed, self-hosted by `next/font`.

| Role | Family | Setting |
|---|---|---|
| Display | Bricolage Grotesque | Weight 700, width axis 75 (condensed), optical size 96, tracking -0.025em, sentence case |
| Voice | Fraunces italic (`.voice`) | Optical size 144, SOFT 30. The human, heritage line inside headlines |
| Body and interface | Schibsted Grotesk | 17px / 1.6; `text-lede` for standfirsts |
| Labels and data | Geist Mono (`.label`) | 0.74rem, uppercase, tracked 0.08em. Folios, metadata, dates |

Scale (fluid): `text-colossal` (hero, 4.1–15rem), `text-display` (page openings), `text-title` (section headlines), `text-heading`, `text-lede`, `text-label`.

Headlines usually have two voices: a plain condensed line, then a Fraunces italic line (red-deep on paper, gold or bone on midnight). Scores and seasons use the display face at full width with tabular figures (`.wide`, `.tabular`). Measure: body copy is capped at about 40rem.

## Motion

| Token | Value | Use |
|---|---|---|
| `--ease-out` | cubic-bezier(0.22, 1, 0.36, 1) | Everything that arrives |
| `--ease-in-out` | cubic-bezier(0.65, 0, 0.35, 1) | Wipes and the menu |
| `--m-hover` | 180ms | Colour and hover |
| `--m-ui` | 320ms | Small interface changes |
| `--m-text` | 900ms | Headline lines rising from their mask |
| `--m-photo` | 1300ms | Photograph wipes |
| `--m-stagger` | 70ms | Between staggered items |

Attributes (see the motion block in `globals.css`):

- `data-reveal=""` on a heading with `<Lines>`: each line rises out of a mask.
- `data-reveal="fade"`: fade and rise.
- `data-reveal="photo"`: crest-slant wipe with the image settling from 1.12 scale.
- `hero-in` on a page's first section: the same effects run once on load, no observer.

**Static first.** The hidden starting states only apply under `html.motion`, which an inline script adds when reduced motion is not requested. `components/site/RevealObserver.tsx` reveals elements after hydration. If it has not started within four seconds the class is removed. Without JavaScript, or with reduced motion, every page is complete and still. Scrolling is always native: no smooth-scroll library, parallax or scroll-jacking.

Sections that stay deliberately still: the homepage club statement, the training timetable, the results ledger and the footer.

## Components

| Component | File | Notes |
|---|---|---|
| `SiteHeader` | `components/site/SiteHeader.tsx` | Compact bar (three links, Join, Menu). It hides when scrolling down and returns when scrolling up. The full-screen numbered menu has a photo window, focus trapping, `inert` page and Escape to close. Mobile action bar after the hero |
| `SiteFooter` | `components/site/SiteFooter.tsx` | Serif statement, three link groups, verified contact, slanted wordmark, Xorify attribution |
| `ButtonLink` / `Button` | `components/ui.tsx` | Square. Variants `red`, `red-on-dark`, `dark`, `light`, `gold`. Slanted fill and travelling arrow on hover |
| `TextLink` | `components/ui.tsx` | Secondary action with drawn underline and arrow |
| `Frame` | `components/ui.tsx` | Photograph with reveal, optional slant and caption with split mark. `box` sizes the photo, `className` places it |
| `Lines` | `components/ui.tsx` | Masked headline lines |
| `Folio` | `components/ui.tsx` | Numbered section marker (`01 —— The club`) |
| `IntroWindow` / `IntroPaper` | `components/blocks.tsx` | Two page-opening compositions; several pages use bespoke openings instead |
| `TrainingTimetable` | `components/blocks.tsx` | When, where, cost and kit as a ruled timetable |
| `SeasonLedger` / `ResultsLedger` / `MatchdayFacts` | `components/blocks.tsx` | Fixtures or an honest "to follow" state with verified channels; results as a scoreboard |
| `Story` | `components/blocks.tsx` | `lead`, `feature` and `line` treatments, mixed in one list |
| `Closing` | `components/blocks.tsx` | Closing invitation; vary title and photo per page |
| `FindYourPlace` | `components/FindYourPlace.tsx` | Two-question guide; links to the form pre-filled via query string |
| `EnquiryForm` / `EnquiryFormFromQuery` | `components/` | Validation in `lib/enquiry.ts` |
| `Confirm` | `components/Confirm.tsx` | Hides unconfirmed facts in production, outlines them in development |

## Principles

1. Real club photography only. Never stock or AI-generated people, matches or places.
2. One bold move per section; everything else stays quiet.
3. Say exactly when, where and what it costs. Specific beats clever.
4. Square corners, hairline rules, no cards, no pills, no gradients except photographic scrims.
5. Vary the composition, not the components: inner pages each open differently.
