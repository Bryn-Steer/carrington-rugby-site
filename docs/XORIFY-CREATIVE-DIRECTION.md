# Carrington RUFC: Xorify creative direction and design report (v3)

*Private to Xorify. Branch `redesign-v3-xorify`, December 2026.*

> **Superseded by v4** (branch `redesign-v4-xorify-refined`). v4 removes the 17° split, the second and third typefaces, the concepts and the mobile action bar in favour of Xorify's established language: one typeface, inset rounded panels, rounded photography and consistent motion. See [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md). This report is kept for history.

This report covers the third version of the Carrington RUFC website: why it looks the way it does, how it is built, what was measured, and what the club still needs to supply. The design tokens and components themselves are documented in [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md).

---

## 1. Summary

v2 rebuilt the site in Next.js and fixed v1's content and technical problems, but it looked like a generic sports template: condensed capitals over a darkened photo, a yellow button, a striped divider. v3 keeps all of v2's engineering (verification system, SEO, redirects, forms, tests) and replaces the design with a Xorify signature identity.

- **Idea:** *belonging to something bigger than the game.* The headline is "More than eighty minutes."
- **Signature:** the 17° diagonal from the club crest. It splits the homepage hero, cuts every photograph and opens the menu.
- **Voice:** two typefaces in one headline. A condensed grotesque states the fact; an italic serif adds the human part ("Join / *the club.*", "The Pigs / *since 1957.*").
- **Palette:** midnight navy and warm paper, with red for action and gold used sparingly.
- **Conversion:** a "Find your place" guide. Five honest answers route each visitor to the right first step, with no personal data collected.

| | |
|---|---|
| ![v1, v2, v3 homepage](screenshots/v3/compare/home-v1-v2-v3.jpg) | |
| *Homepage at 1440px: v1, v2, v3.* | |
| ![mobile](screenshots/v3/compare/home-mobile-v1-v2-v3.jpg) | |
| *Homepage on mobile: v1, v2, v3.* | |

---

## 2. Reference study

Three Xorify sites were studied, both in the browser and in their source. None was modified.

| Site | What it does well | Principle taken |
|---|---|---|
| **Neaten** ([neaten-website.vercel.app](https://neaten-website.vercel.app)) | A framed hero rather than an edge-to-edge photo. A guided diagnostic tool that turns browsing into a decision. A sticky mobile call to action. Mono "eyebrow" labels above headings. | Convert by **guiding**, not by repeating "Join now". Treat mobile as its own layout, with one persistent action. |
| **Xorify** ([xorify.com](https://www.xorify.com)) | Two-voice headlines. A header with only a hamburger and one CTA, opening a full-screen numbered menu. One easing curve and a named timing scale across the site. Static-first: content is readable before any animation. | A **single motion language** (one curve, a few durations). A menu that feels like part of the site, not a drawer. |
| **Blackstar preview** | Brand geometry used as a window: photographs clipped by the star shape. | Take a shape from the client's **own mark** and use it to frame imagery. For Carrington that shape is the crest's slant. |

Screenshots: [`screenshots/v3/reference/`](screenshots/v3/reference/). The Blackstar preview sits behind Vercel authentication. It was studied in the logged-in browser and from the local project, so no screenshot is archived here.

**Shared Xorify DNA, as applied to a sports club:**

1. One distinctive geometric signature from the client's mark, used consistently.
2. Editorial typography with two voices.
3. Restraint: few colours, generous space, no decoration without meaning.
4. Motion that is quick, consistent and never blocks reading.
5. A guided conversion path instead of a wall of buttons.

---

## 3. Concepts

Three working prototypes of the hero and navigation were built at `/concepts/a`, `/b` and `/c`. They are kept in the branch, excluded from the sitemap, marked noindex, and return a 404 in production builds.

| Concept | Idea | Verdict |
|---|---|---|
| **A: Sporting editorial** | "The Carrington Review": a newspaper masthead with columns. | Distinctive, but it read as a gimmick, and the club does not publish enough to sustain a newspaper look. |
| **B: Cinematic heritage** | Full-bleed huddle photo, gold serif "More than eighty minutes". | The strongest line, but the layout was the cliché the brief ruled out: a centred headline over a darkened photo. |
| **C: Modern sporting culture** | A slanted photo window cut on the crest angle. "Rugby. And everything that comes with it." | The strongest identity, and the only one that could only be Carrington. |

![Concepts A, B, C](screenshots/v3/concepts/concept-c-1440.jpg)
*Concept C at 1440px. A and B are in [`screenshots/v3/concepts/`](screenshots/v3/concepts/).*

**Chosen direction: C, combined with the best of the other two.**

- From **C**, the crest slant became "The Split": the homepage hero divided diagonally, photograph above and midnight below, with a thin gold edge.
- From **B**, the line "More than eighty minutes" and its gold italic serif voice.
- From **A**, the editorial pacing of the paper-coloured sections: folio numbers, ledgers and archive lines.

C's original line, "Rugby, and everything that comes with it", became the footer sign-off.

---

## 4. Design system

### Colour

The palette comes from the crest and kit, refined for screens. All text pairings meet WCAG AA, and the contrast figures are in `DESIGN-SYSTEM.md`.

| Token | Hex | Role |
|---|---|---|
| midnight | `#0b1322` | Primary dark ground (deeper than the kit navy, so photographs glow against it) |
| navy / navy-2 | `#15223b` / `#1f3052` | Layering on dark |
| paper / paper-2 / bone | `#f3eee4` / `#e7e0d2` / `#f7f3ec` | Warm off-white grounds and text on dark (never pure white) |
| red / red-deep | `#c8140f` / `#a3100b` | Action: buttons, focus, italic voice on paper |
| gold | `#efb300` | Sparing: the italic voice on dark, the hero's split edge, honours |
| stone, fog, fog-2 | | Neutral text |

Rules:
- Red means "do something".
- Gold means "this matters" and never appears on paper.
- No gradients, except one functional legibility scrim under the hero photograph.

### Typography

v2 used Big Shoulders and Archivo. They are competent, but they belong to every sports template. Their all-caps headlines shout, and they have no second voice.

| Role | Typeface | Why |
|---|---|---|
| Display | **Bricolage Grotesque**, set condensed through its width axis (wdth 75) | Characterful ink-trap details, and condensed without being a generic "sports" face. Sentence case keeps it conversational. |
| Voice | **Fraunces italic** | The human, heritage voice inside headlines. |
| Body and interface | **Schibsted Grotesk** | Designed for news publishing, so it is very readable at length. |
| Labels and data | **Geist Mono** | Folios, dates, scores and fixtures. |

All four are SIL Open Font License and self-hosted through `next/font`, so no requests go to Google at runtime. For performance, Fraunces loads only its optical-size axis and the mono face is not preloaded.

### The signature: the crest slant

`--slant: 0.3057` (tan 17°). It is used in a few places:
- Utility classes `slant-bl`, `slant-tr` and `slant-br` cut a photograph's corner along the crest angle. They use container query units, so the angle stays true at any size.
- It shapes the homepage split.
- It sets the menu's opening edge.
- It gives the button hover fill its skew.
- It shapes the footer wordmark's baseline cut.

It is never decorative on its own: it always frames something.

### Components

All components live in `components/ui.tsx`, `components/blocks.tsx` and `components/site/`.

- **Header:** crest, wordmark, three links, a red "Join the club" button and Menu. It hides on scroll down and returns on scroll up.
- **Full-screen menu:** numbered items, each with a one-line note, plus a photo window that changes with the hovered item. Built as an accessible dialog with a focus trap, Escape to close, background content inert, and focus returned to the toggle.
- **Mobile action bar:** "Wednesdays · 7:00pm / Come and try rugby", shown after the hero and hidden near the footer and on form pages.
- **Openings:** `IntroWindow` (midnight, slanted photo) and `IntroPaper` (paper, typographic). Some pages have bespoke openings: the Training headline is the training time itself, History has a black-and-white panorama, and Contact has a giant email address.
- **Ledgers:** fixtures, results, honours and partners are set as tabular ledgers, not cards.
- **Find your place:** a radio group of five paths, optional reassurance answers ("I'm not fit enough", "I've never tackled"…), and a tailored next step. Player paths pre-fill the enquiry form through a whitelisted query string. Nothing is stored or sent.
- **Closing invitation:** "Wednesday. / Seven o'clock. / *Bring your boots.*", with a photograph, on most pages.
- **Footer:** a serif sign-off, three link groups, the "Find us" details, a giant slanted "Carrington" wordmark, and "Designed & developed by Xorify."

Deliberately absent: cards, bento grids, pills, glassmorphism, gradient fills, icon-per-paragraph layouts, carousels and stock imagery.

### Motion

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Everything that arrives |
| `--ease-in-out` | | Clip wipes |
| `--m-hover` / `--m-ui` | 180 / 320 ms | Hovers, menu items |
| `--m-text` / `--m-photo` | 900 / 1300 ms | Line reveals, photo wipes |
| `--m-stagger` | 70 ms | Sequences |

- **Hero entrance**, once on load: headline lines rise out of masks, the photo opens along the slant, and the image settles from 1.14× scale.
- **Scroll reveals:** an IntersectionObserver sets `data-in` on lines, fades, photo wipes and drawn rules. Many sections deliberately stay still.
- **Static-first:** content is fully visible without JavaScript. The `motion` class is added only when the visitor allows motion, and a 4-second failsafe removes it if scripts never start.
- **Reduced motion:** no transforms or wipes at all.
- Only transform, opacity and clip-path are animated. There is no scroll hijacking, no loading screen and no parallax.

---

## 5. Page by page

Every page has its own composition. Full-page captures are in [`screenshots/v3/desktop/`](screenshots/v3/desktop/) and [`screenshots/v3/mobile/`](screenshots/v3/mobile/), and first-screen captures at 390, 768, 1024, 1440 and 1920 are in [`screenshots/v3/folds/`](screenshots/v3/folds/).

| Page | Composition |
|---|---|
| Home | The Split hero, then the club statement. After that: matchday ledger, people, Find your place, stories, partners and the closing invitation. |
| About | Paper opening with club facts, pull quote, numbered values manifesto, "Officers of the club" honours board, and the heritage photograph. |
| History | "The Pigs / *since 1957*", a monochrome panorama, and eight dated chapters set as a ledger. |
| Teams | A giant "XV" with team facts, the "No trials. / *No minimum standard.*" pathways, and the timetable. |
| Fixtures | "Matchday." with key facts, then the season ledger (or an honest "fixtures to follow" state that links to Pitchero and social channels), results and honours. |
| Training | The headline is the fact: "Wednesdays. / *7:00pm to 8:30pm.*" Then essentials, a five-step first night, the kit list and safety. |
| Join the club | "Join / *the club.*", Find your place, three numbered steps, and the enquiry form on midnight. |
| Stories | A masthead, a lead story, staggered features and archive lines. Articles get an editorial header, sticky metadata and a drop cap. |
| Community | A contact-sheet collage, "The friendships / *outlast the bruises.*", and traditions set in the serif. |
| Volunteer, Sponsors, Contact | Each opens differently, then gives a numbered list of roles or options and an enquiry form. |
| 404 | "Knocked / *on.*" |

---

## 6. Photography

### Art direction

**What exists:** 11 genuine club images.
- The two evening training portraits are excellent and were re-exported from the 3000px originals in `~/Documents/Clients/Carrington/Final`.
- The rest are 1020–1920px phone shots.

**House grade:** applied by `scripts/grade-photos.py` (Pillow) from the untouched sources in `assets-src/photos/`.
- Pitch greens tamed (hue 70–160°, saturation ×0.72).
- Overall saturation 0.86 and contrast 1.04.
- Split tone: navy shadows, warm highlights and slightly lifted blacks.

This pulls mixed phone photography into one family that sits naturally on midnight and paper.

**Monochrome variants** of the squad, huddle, squad line and maul are used for heritage moments, such as History and the About heritage section. They also let the same photograph appear twice without feeling repeated.

**Detail crops** come from existing frames: boots, lineout, cones and ball. They give documentary texture without inventing anything.

**Framing rule:** photographs are always cut by the crest slant or set in a documentary grid with mono captions ("Wednesday evening. The cones go out before seven."). They are never used as a dark wash behind text, except in the homepage hero, where the split keeps text off the image.

**Everything shown is real.** There are no fictional people, no stock images and no generated imagery.

### Known limitations

- `social-summer.jpg` is 734px wide and soft at large sizes, so it is kept small.
- The evening player portrait (`training-dusk-player`) shows a Japan shirt, not club kit. It is used only in the closing invitation and should be replaced first.
- With 11 photographs, some repeat across pages. Monochrome variants and crops reduce this, but new photography is the real fix.

The updated commission brief, including a video plan, is in [`PHOTOGRAPHY-SHOT-LIST.md`](PHOTOGRAPHY-SHOT-LIST.md).

---

## 7. Quality and performance

All results were measured on this branch on 12 December 2026, against a production build (`next build` + `next start`).

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run lint` | Pass, no warnings |
| `npm test` | 11 / 11 pass, including 2 new tests for the Find your place query whitelist |
| `npm run build` | Pass. 29 static routes, and concepts return 404 in production. |
| `npm run content:check` | Runs. It lists the facts awaiting club confirmation (see section 8). |
| Lighthouse accessibility / best practices / SEO | **100 / 100 / 100 on all 15 public routes** |
| Lighthouse performance, desktop | 97–99. LCP 0.9–1.3s, CLS 0, TBT 0ms |
| Lighthouse performance, mobile (simulated slow 4G) | 84–88. LCP 3.9–4.6s, CLS 0, TBT 30ms |
| Scripted interaction QA | The menu dialog opens, traps focus (14 stops), closes on Escape and returns focus. Main content is inert while open. Navigating from the menu closes it. Find your place routes correctly and pre-fills the form. The mobile action bar appears after the hero. Reduced motion disables the motion class. With JavaScript off, no hidden content. No console errors or hydration warnings on any route. |

**Fixes made during QA:**
- Invalid `<dl>` markup on Training. It cost 7 accessibility points and is now an ordered list with headings.
- The mobile hero image was oversized (`sizes` 200vh → 110vh).
- Dropped the barely visible Fraunces SOFT axis and stopped preloading the mono face.
- The Fixtures facts sat over a busy photograph and now sit on navy.
- Empty space above tablet openings.
- No photograph on mobile Training.
- Radio buttons drawn as checkboxes.
- Player-specific hint text on the sponsorship form.

**Mobile LCP** is the one number below target. It is made up of the 130KB hero photograph plus about 300KB of four variable fonts, loaded over Lighthouse's throttled connection. Options, if needed:
- Drop to three typefaces by moving labels to Schibsted.
- Subset Bricolage to the weights used.
- Commission a hero photograph that compresses better than the current phone shot.

On Vercel's CDN with cached image variants, real-world LCP will be lower than this local measurement.

---

## 8. Outstanding club information

`npm run content:check` lists every item, and [`CONTENT-TO-CONFIRM.md`](CONTENT-TO-CONFIRM.md) has the full checklist. The ones that matter most for v3:

1. **Training venue.** The v1 site says Partington Sports Village (M31 4RB), but the club's 2023 profile says Flixton fields (M41 5GJ). The whole Training page and the closing line "Wednesday. Seven o'clock." depend on this.
   - The closing line is written for a 7pm start. If the time changes, update the copy in `components/blocks.tsx` (`Closing`).
2. **2026/27 fixtures.** None are published, so the site shows an honest "to follow" state and links to Pitchero.
3. **Captain and vice-captain full names**, which currently appear as "Alex" and "Tom".
4. **Sponsors.** Xamax, Whittakers Fish & Chips, Hartford Preschool and Sport England are unconfirmed, so they are hidden in production.
5. **Membership fees.** Not stated anywhere. The site says only "free to come and try".
6. **Article bylines and the rewritten article** "From 'I'll just watch'…", which need the club's sign-off.
7. **Instagram handle** and the X account.

---

## 9. Decisions, assumptions and compromises

- **Headline "More than eighty minutes."** It says the concept without saying "community" or "family", and it avoids clichés like "Passion. Pride. Rugby."
- **Fewer top-level links.** Matchday, Training and The club are in the bar; everything else is in the numbered menu. For a club this size, three links and one clear button make a calmer first impression than seven competing links.
- **No invented content.** The fixtures module shows a designed empty state rather than placeholder matches. Unconfirmed partners are hidden in production, and the officials appear only by the names v1 published.
- **Paper, not white.** Pure white made the photography look cold next to the midnight sections.
- **Gold kept off paper.** It fails contrast there and cheapens it.
- **Concept prototypes kept in the branch**, behind a production 404, so the alternatives remain reviewable without a separate branch.
- **Headless screenshot note.** Puppeteer's emulated viewport resizing fails to paint some clipped hero photographs. Real Chrome window resizing was tested and paints correctly. The documentation screenshots were stitched from real-viewport frames for accuracy.
- **Not done, by instruction:** nothing was pushed, deployed, purchased, or changed on `main` or `redesign-v2`.
