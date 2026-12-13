# Design system (v5: "The Pigs")

v5 keeps v4's Xorify craft (one container, one type family, a consistent spacing scale, static-first motion) and gives it Carrington's identity: red and gold taken from the crest, condensed athletic type, campaign-style stages and a matchday attitude. Tokens live in `app/globals.css` under `@theme` and `:root`.

## Colour

Sampled from `public/brand/crest.png`.

| Token | Value | Use |
|---|---|---|
| `red` | `#c8090c` | Brand red: buttons, accents |
| `red-deep` / `red-dark` | `#9a0709` / `#5c0406` | Red text on light; gradient depth |
| `gold` / `gold-soft` | `#f2b200` / `#ffcf3f` | Gold on night or deep red, large type, CTAs |
| `night` / `ink` | `#120c0d` / `#160f10` | Matchday sections, footer, text |
| `paper` / `sand` | `#f6f0e6` / `#ece2d2` | Warm light sections and tiles |

Section moods: `.on-dark .bg-night-glow`, `.on-red .bg-red-glow` (base deepened to `#940709` so gold clears 3:1 on large type) and paper. `.grain` adds film grain.

Contrast rules:
- Small text on red is white. Gold on red is for large type only.
- Gold is never used as text on paper.
- `.chapter-n` and `.eyebrow` set their colour from the section they sit in.

## Typography

One family: **Archivo** variable (SIL OFL, via `next/font`), using its width axis.
- `text-mega`, `text-display`, `text-h1` and `text-h2` are uppercase at `font-stretch` 64%, weight 800.
- `text-h3` and `text-statement` are slightly condensed.
- Body text uses normal width.

`.outline-text` gives stroked type, used for decorative numbers such as the "1957" and "THE PIGS" in the footer.

## Brand components (`components/brand.tsx`)

- `Marquee`: red, gold or night ticker.
- `CrestBadge`: the official crest inside a slowly rotating text ring.
- `CrestWatermark`: the mono crest, used large and faint.
- `Chapter`: numbered section labels.

The crest artwork itself is never altered.

## Layout

- `.frame` is the only container.
- Sections use `.section`, which applies `--section` (88–168px) vertical space.
- `PageHeader` is a full-bleed stage: a photo on night, or the red glow with a crest watermark when there is no photo.
- The fixed header is transparent over the stage, with a dark scrim, and turns solid night once scrolled. It hides while scrolling down.
- The mobile menu is a full-screen red wipe.

## Motion

Static-first: the content is complete without JS, and `html.motion` turns effects on.

- **Hero:** photo settle, a red wash wipe, line-by-line headline, rule draw and badge entrance, all timed from `--hero-delay`.
- **Reveals:** `data-reveal` values `""`, `lines`, `photo` and `rule`, triggered by `RevealObserver`.
- **Scroll-linked** (CSS `animation-timeline`, no JS, no scroll hijacking): `.parallax`, `.parallax-soft`, `.hero-parallax`, `.hero-lift`, `.drift`, `.drift-rev`, `.mask-in`. `.parallax-soft` (scale 1.06, ±2.5%) is for group photos, so movement never crops a face.
- **MotionEffects:** magnetic buttons on fine pointers, and `data-count` number count-ups.
- **Durations:** hover 220ms, UI 450ms, text 900ms, photo 1200ms.
- **Reduced motion:** `prefers-reduced-motion` disables all of the above.

## Photography

See `docs/PHOTOGRAPHY.md`: per-photo focal points, portrait crops for full-bleed stages, tight-headroom stages that start below the nav, and cover-aware `sizes`.
