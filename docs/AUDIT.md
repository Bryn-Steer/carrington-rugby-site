# Carrington RUFC website: audit and redesign report

Prepared by Xorify, 12 December 2026.

## 1. Recovery

- The project was not on the local machine. Only photography existed locally: `~/Documents/Carrington` and `~/Documents/Clients/Carrington/Final`.
- **Repository:** `github.com/Bryn-Steer/carrington-rugby-site` (`main`, 3 commits, latest 18 April 2026). A second repository, `Bryn-Steer/carrington-rugby`, is empty.
- **Live deployment:** Vercel, at `carrington-rugby-site.vercel.app` and the custom domain **www.carringtonrugby.com**. The production bundle hash (`main.9664748e.js`) matches a local build of `main`, so `main` is exactly what is live.
- **Local clone:** `~/Developer/carrington-rugby-site`, on branch **`redesign-v2`**. `main` is untouched, nothing has been pushed, and no history was rewritten.
- A read-only worktree of `main` sits at `~/Developer/carrington-rugby-site-original` for side-by-side comparison. The v1 source is also preserved inside the branch at `legacy/`.

## 2. Audit of v1

### Technology
- Create React App 5, which has been deprecated since 2025, built on a purchased running-club template ("Zunzo"). The package name was still `zunzo-react`.
- **Client-side rendering only.** Every URL served the same empty HTML with the title "Carrington Rugby Club" and the meta description "Web site created using create-react-app". There were no per-page titles, no Open Graph tags, no sitemap and no structured data.
- Bootstrap, WOW.js, Swiper, react-modal-video and react-countup were bundled, and 20 template stylesheets were imported. A 1.2 MB SVG (`about/mask2.svg`) sat in the About section. Login, register, cart-timer and theme-switch components were wired in but did nothing.
- About 15 MB of images, of which roughly 220 were template stock (runners, trainers, Hoka and Salomon products).

### Measured performance (Lighthouse 13, mobile, production build)

| Page | Performance | Accessibility | Best practices | SEO | LCP | Page weight |
|---|---|---|---|---|---|---|
| v1 home | 73 | 71 | 96 | 92 | 10.0 s | 4,636 KiB |
| v1 about | 72 | 68 | 96 | 92 | 7.8 s | 3,534 KiB |

### Content accuracy (the most serious issues)
- **Wrong address:** the club address was given as *Banky Lane, Sale, M33 5SL*, which is Ashton on Mersey RUFC's ground.
- **Placeholder contact details still live:** phone `0161 123456` and three different email addresses, one of them the template's `hello@zunzo.com`.
- **Template page in production:** `/event-details` showed "Zunzo Fun Run 2023 – $45/ticket – 710 1st St. Easton, PA".
- **Stock hero image:** the cinematic hero photo shows Cape Town Stadium, not Carrington.
- **Template copy:** the About page included "Welcome to our vibrant running community… running tutorials… running news".
- **Unverifiable content:** testimonials ("Albert", "Hugo", "Chris") and joke statistics ("1,000,000 pints drunk").
- Article 4 repeated article 1's body word for word.
- The partner strip alternated a Sport England logo with the club crest. No partnership is verified.

### Design and UX
- Templated look: Oswald headings with a lime-green accent left over from the template, checkerboard decorations, and a dark section with low-contrast grey text (the main accessibility failure).
- The hero's competing "New event" card promoted a June 2026 event, so it was stale once the summer passed.
- Navigation had only four items (Home, About, Blogs, Contact). There were no routes for training, teams, fixtures or joining, the core recruitment journeys.
- The "Join our club" form had Male and Female radio buttons, no labels, no validation and no submit handler.

### What was kept
- **Brand:** the modern "Carrington Pigs" crest, the red and gold, and the nickname.
- **Photography:** every genuine club photo (11 after removing duplicates).
- **Copy:** the "Find your place on the pitch" line, the mission and vision, the four articles (edited), and the training details.
- **Hosting:** Vercel and the domain, with no change needed.

## 3. Research

Club facts were verified against the club's own channels:
- **Pitchero** (`pitchero.com/clubs/carrington1`): colours #FF0000 and #FCE105, crest, officials, the 2018/19 Halbro North West Leagues Division 3 South results, Division 4 East title (2015/16), sponsors, the Willow Rose Fund, and the Facebook (CRUFCpigs) and X accounts. Its data is mostly 2015 to 2019.
- **FYB Rugby club profile** (written by the club, September 2023): the full club history (founded September 1957 as Shell Carrington RUFC), one men's team, the email address, and training then at Flixton fields.
- Professional references for design calibre only, with nothing copied: England Rugby, British & Irish Lions, Sale Sharks, Harlequins, Bath Rugby and New Zealand Rugby. Common threads: full-bleed photography, condensed display type, kit colours used structurally rather than decoratively, and a clear primary action.

## 4. Creative direction

**"Built from the kit."** Every visual decision traces back to what the Pigs wear:
- **Palette:** scarlet and gold from the shirt halves, and navy from the shorts, used as the dark base instead of black. A cool chalk grey is the quiet surface.
- **Signature:** the crest's diagonal red-and-gold split. It appears as a hard-edged bar where the hero meets the page, on the training strip, and as small accents. It is used sparingly, never as a gradient wash.
- **Type:** Big Shoulders (condensed, athletic, with an optical-size axis) for headlines; Archivo for body text and labels. Both are self-hosted at build time.
- **Composition:** each section has its own layout: a full-bleed hero, a scoreboard-style fixture board, an editorial "1957" heritage block, a navy pathways grid, a photo mosaic, a lead-and-list news layout, and a scarlet call-to-action band. Corners are square throughout (rugby kit doesn't do pills).
- **Motion:** one orchestrated moment, where the hero headline rises line by line, disabled under reduced motion. There are no scroll-triggered fade-ins.
- **Voice:** plain, warm and specific: "Wednesday. 7pm. Bring your boots."

## 5. Technical approach

- **Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.** Every route is statically generated, so the site stays free to host on Vercel's existing plan.
- **Content as typed data** (`content/*.ts`), with every fact tagged `verified`, `existing` or `unconfirmed` plus its source. Unconfirmed content is automatically excluded from production builds. `npm run content:check` prints the outstanding list.
- **Design tokens** in `app/globals.css` (`@theme`). Shared components are in `components/`.
- **Images** go through `next/image` (AVIF and WebP, responsive sizes, lazy loading) from a central registry with alt text and focal points.
- **SEO:** unique titles, descriptions and canonical URLs per page; Open Graph and Twitter cards; `sitemap.xml`; `robots.txt`; JSON-LD (SportsOrganization, BreadcrumbList, NewsArticle, and SportsEvent once fixtures exist); and local-intent copy ("rugby club in Carrington, Manchester", "rugby training in Partington").
- **Forms:** accessible validation (error summary, inline messages, `aria-invalid`), a honeypot, and delivery by email app with no service required, or to any JSON endpoint via an environment variable.
- **Security headers:** `nosniff`, `Referrer-Policy`, `X-Frame-Options` and `Permissions-Policy`. No secrets exist in the repository; `.env*` is ignored.
- **Dependencies:** three runtime packages (`next`, `react`, `react-dom`), down from twelve.

## 6. Results (measured, not estimated)

### Lighthouse 13, production build (`next build && next start`), localhost

| Page | Device | Performance | Accessibility | Best practices | SEO | LCP | CLS | Page weight |
|---|---|---|---|---|---|---|---|---|
| Home | Mobile | **100** | **100** | **100** | **100** | 0.9 s | 0 | 465 KiB |
| Home | Desktop | **100** | **100** | **100** | **100** | 0.2 s | 0 | |
| Training | Mobile | 100 | 100 | 100 | 100 | 1.4 s | 0 | 454 KiB |
| Join the club | Mobile | 100 | 100 | 100 | 100 | 1.4 s | 0 | 423 KiB |
| Fixtures | Mobile | 100 | 100 | 100 | 100 | 1.3 s | 0 | 426 KiB |
| About | Mobile | 100 | 100 | 100 | 100 | 1.4 s | 0 | 467 KiB |
| Article | Mobile | 100 | 100 | 100 | 100 | 1.5 s | 0 | 503 KiB |

Localhost results are an upper bound. Re-run against the Vercel preview URL before launch.

### Automated QA (headless Chrome)
- **Responsive sweep:** 16 pages × 6 widths (375, 390, 768, 1024, 1440, 1920), 96 combinations, with **zero horizontal overflow and zero console errors**.
- **Interaction tests (23 checks, all passing):** mobile menu (open, focus moves in, focus trap, Escape closes, focus returns, closes on navigation, scroll lock); skip link; visible focus; form validation (error summary focus, `aria-invalid`, email, phone and experience rules); valid submission produces a correct pre-filled email; a full crawl of internal links (22 URLs, no 404s); legacy redirects (308); custom 404; reduced-motion handling.
- **Code checks:** `tsc --noEmit` clean, ESLint clean, Vitest 9 of 9 passing.
