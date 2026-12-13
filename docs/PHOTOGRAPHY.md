# Photography inventory

All photographs are genuine Carrington RUFC images. The pipeline is `scripts/grade-photos.py`:

- **Grade:** the house grade is unchanged.
- **Enhancement:** chroma-only deblocking, conservative Lanczos resampling and a modest luma-only unsharp mask. Nothing is generated, retouched, added or removed.
- **Delivery:** `next/image` serves AVIF or WebP at the size each screen needs.

## Where the files live

| Folder | What | In git |
|---|---|---|
| `~/Documents/Clients/Carrington/Final/`, `~/Documents/Carrington/` | Photographer's exports. Never modified. | No |
| `~/Documents/Maryna Manchester/2026/2026-09-30/IMG_8857.CR2`, `IMG_8858.CR2` | Canon EOS 4000D RAW originals of the dusk set, 5184×3456. Never modified. | No |
| `assets-src/originals/` | Byte-identical local copies of the exports. | No (public repo) |
| `assets-src/photos/` | Working sources: sRGB, with EXIF and location data stripped. | Yes |
| `public/photos/` | Web masters written by the pipeline. | Yes |

No originals were found on disk for the v1 photos (match, social and squad images). Searches covered `~/Documents`, `~/Desktop`, `~/Downloads`, `~/Pictures` and the v1 repository. Those photos use the largest surviving copy, the v1 site's files. Each was matched pixel for pixel to the v1 file named below.

## Inventory

| Key | Source | Source size | Web master (enhancement) | Portrait crop | Used on |
|---|---|---|---|---|---|
| `huddle` | v1 `images/parallax/rug.jpg` (`team-huddle.jpg`) | 1920×984 | 2880×1476 (1.5×) | 1476×1968 | Home hero, Teams |
| `squad` | v1 `images/parallax/2.jpg` (`squad-photo.jpg`) | 1920×858 | 2880×1287 (1.5×) | 1288×1716 | "Become a Pig" footer (every page), news |
| `maul` | v1 `images/evtent/event4.jpg` (`match-maul.jpg`) | 1402×640 | 2804×1280 (2×) | 960×1280 | About header, news |
| `tackle` | v1 `images/evtent/event2.jpg` (`match-tackle.jpg`) | 1402×640 | 2804×1280 (2×) | 960×1280 | Fixtures header, Teams, Home, news |
| `carry` | v1 `images/blog/post-widget1.jpg` (`match-carry.jpg`) | 1368×1369 | 2052×2054 (1.5×) | 2054×2738 | Sponsors header, Home |
| `lineout` | v1 `images/blog/blog2.jpg` (`blog-2.jpg`) | 1020×574 | 2040×1148 (2×) | n/a | Home gallery, news |
| `socialGroup` | v1 `images/blog/blog3.jpg` (`blog-3.jpg`) | 1020×574 | 2040×1148 (2×) | 860×1148 | Home gallery, Community header |
| `squadLine` | v1 `images/blog/blog4.jpg` (`blog-4.jpg`) | 1020×574 | 2040×1148 (2×) | n/a | About, Community, news |
| `summerSocial` | v1 `images/evtent/new-event.jpg` (`social-summer.jpg`) | 734×488 | 1468×976 (2×) | n/a | Home gallery, Community, news |
| `duskCoach` | `Final/carrington0-2.jpg` (Lightroom export of IMG_8858.CR2) | 2858×4341 | 2858×4341 (none) | n/a | Training hero, Home "Meet the Pigs" |
| `duskPlayer` | `Final/carrington0.jpg` (Lightroom export of IMG_8857.CR2) | 3181×4771 | 2000×3000 (kept at its previous size while unused) | n/a | Not currently used |
| `squadLineMono` | from `blog-4.jpg` | 1020×574 | 2040×1148 (2×) | 860×1148 | History header, Home "Our colours" |
| `maulMono` | from `match-maul.jpg` | 1402×640 | 2804×1280 (2×) | 960×1280 | History |
| `huddleMono` | from `team-huddle.jpg` | 1920×984 | 2880×1476 (1.5×) | n/a | Community |
| `squadMono` | from `squad-photo.jpg` | 1920×858 | 2880×1287 (1.5×) | n/a | Not currently used |
| `ballDetail` | crop of `carrington0-2.jpg` at native resolution | n/a | 820×1025 | n/a | Training ("Nothing fancy." pair), news |
| `bootsDetail` | crop of `IMG_8858.jpg` (Camera Raw export, converted from Adobe RGB) at native resolution | n/a | 820×1025 | n/a | Training ("Nothing fancy." pair) |
| `conesDetail` | crop of `carrington0-2.jpg` at native resolution | n/a | 1800×1350 | n/a | Volunteer |

Before this pass, the dusk set came from a 1975×3000 downscale, and the boots detail was a 938×609 crop of a match photo.

## Composition rules

- **Focal points:** each photo has its own `focus` (CSS `object-position`) in `content/photos.ts`. Pages may override one for a specific crop.
- **Portrait crops:** full-bleed stages use `<picture>`. On portrait screens they serve the portrait crop, which has its own focal point. A box that is portrait at every breakpoint always gets the portrait crop.
- **`tight` photos:** these have little space above the heads (maul, tackle, carry, socialGroup, squadLineMono). In full-bleed stages they start below the navigation and fade in from the night background, so no face sits under the menu.
- **Training hero:** this portrait photo has real sky above the coach. One focal point (`78% 22%`) frames it at every width: the x value applies when the box is height-bound (phones), the y value when it is width-bound (desktop).
- **`sizes`:** computed for `object-fit: cover`. A landscape photo in a taller box needs more pixels than the box width, and the components account for that and for parallax zoom.

## Adding a photo

1. Put the untouched original in `assets-src/originals/`.
2. Add it to `PREPARE` (or copy a stripped sRGB version into `assets-src/photos/`).
3. Add it to `PHOTOS` with an upscale factor (1 if it already has enough pixels) and, if it will run full bleed, a portrait focal x.
4. Run `python3 scripts/grade-photos.py --prepare`.
5. Register it in `content/photos.ts` with alt text and a focal point.
