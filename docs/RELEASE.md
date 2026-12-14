# Production release record

## Hosting

| | |
|---|---|
| Domain | `www.carringtonrugby.com`. The apex `carringtonrugby.com` redirects to www with a 307, set up in Vercel. DNS is on Cloudflare nameservers and is unchanged by this release. |
| Vercel project | `carrington-rugby-site` (team "bryn-steer's projects", Pro plan). A duplicate project, `carrington-rugby-site-xqpn`, built every push until it was deleted on 14 Dec 2026 after checks showed nothing depended on it. Each push now creates exactly one deployment. |
| Git | `Bryn-Steer/carrington-rugby-site`. The production branch is `main`. Pushes to other branches create preview deployments. |
| Framework | The project's preset is still **Create React App** (from the v1 site). `vercel.json` sets `"framework": "nextjs"` for each deployment from this repository. The project settings did not need to change, and an old commit still builds as CRA if it is redeployed. |
| Environment variables | Only `CI` (a CRA leftover, harmless). The site needs none: it defaults to the canonical www URL, the enquiry form falls back to a prefilled email, and unconfirmed content stays hidden. |
| Cost | No change to the plan. Next.js image optimisation uses Vercel Image Optimization. A site this size stays well inside the Pro plan's included usage. |

## Before this release (rollback reference)

| | |
|---|---|
| Live deployment | `3NXJL47NptDcYRPbN4ZCuVHPAigH`, created Apr 18 |
| Deployment URL | `carrington-rugby-site-jvvblshj1-bryn-steers-projects.vercel.app` |
| Commit | `7cb4247` "Initial commit" on `main` (the v1 Create React App site) |

## Rollback

Fastest, with no rebuild: in Vercel, open **carrington-rugby-site, Deployments**. Find the deployment above, open the menu and choose **Instant Rollback** (or **Promote to Production**). The domain switches over in seconds.

If that deployment has expired under the project's 30-day retention policy, redeploy the old code. On a branch, run `git revert` on the release merge, or reset `main` to `7cb4247` only with care, then push. That commit has no `vercel.json`, so it builds with the project's Create React App preset as before.

## Releases

### v5 "The Pigs" (13 December 2026)

| | |
|---|---|
| Commit | `8bdd281` on `main` (fast-forward from `7cb4247`) |
| Preview checked | `CqC5ynshovCZwkrT6ArQqfquXk9k` (7593545) and the `release-v5-final` branch alias (8bdd281) |
| Production deployment | `2uwwdN5zVU6iow77fGka9BFNxFFr`, built by Vercel as Next.js through `vercel.json` |
| Previous production | `3NXJL47NptDcYRPbN4ZCuVHPAigH` (7cb4247, the CRA site). Use this one for Instant Rollback |
| Live checks | www 200; apex 307 to www; http 308 to https; HSTS; Let's Encrypt certificate valid to 21 Jan 2027; all 21 sitemap routes 200; legacy URLs 308; `/nope` 404; images served as AVIF |
| Live Lighthouse, mobile | Performance 96 to 100 on all routes tested, home 100 on a warm cache; accessibility, best practices and SEO 100; CLS 0 |
| Live Lighthouse, desktop | 100 in every category for home and training |
| Infrastructure | No DNS, domain or plan changes. No environment variables added |

### Fixtures and results 2026/27 (14 December 2026)

| | |
|---|---|
| Commits | `efbe3e3` and `c6ec0a6` on `main` (fast-forward from `de7176f`) |
| Preview checked | `fixtures-2026-27` branch alias (c6ec0a6): 21 routes 200, 22 internal links OK, content assertions, images, console |
| Production deployment | `CyDcNRDetQL8PfRTCXDEmiBjKVkz` |
| Previous production (rollback) | `9dQ3DYcVV2fzBsCPuGPWKYGTeqfS` (de7176f, v5 launch). The original CRA site remains `3NXJL47NptDcYRPbN4ZCuVHPAigH`. |
| Content | 9 results, 11 fixtures and the table for NOWIRUL Division 5 East (all matching the league page on 14 Dec); home ground Trafford MV; both Broughton fixtures "Venue tbc" |
| Live Lighthouse | `/` and `/fixtures`, mobile and desktop: 100 in all four categories, CLS 0 |
| Infrastructure | `.github/workflows/league-check.yml` added. Its schedule is off until the `NOWIRUL_AUTOMATION` repository variable is set. No Vercel, DNS or plan changes. |

### Contact: confirmed email and Instagram (14 December 2026)

| | |
|---|---|
| Commit | `af98507` on `main` (fast-forward from `81f8b45`) |
| Production deployment | `EMAf1iBGGcXpY9ocrZvTTHQwJUFa`, built from `af98507`; the preview built cleanly first |
| Previous production (rollback) | `33r1TeD4Vt4zTS7rGcLZFfysVdwS` (81f8b45) |
| Change | carringtonrufc@gmail.com confirmed by the club; Instagram direct messages (ig.me/m/carrington_rufc) offered alongside it. Both are set in `channels` in `content/club.ts`. |
| Live checks | All 21 routes return 200 and link only to carringtonrufc@gmail.com; Instagram links resolve; the closing band, contact page, mobile menu and forms were checked at 1440 and 390 with no console errors |

### Compliance, accessibility, security and SEO (14 December 2026)

| | |
|---|---|
| Commit | `0419c71` on `main` (fast-forward from `f77a568`), branch `compliance-and-optimisation` |
| Preview checked | `59hUH7hSJeXRWJcZExkTx8vqgLPd`: preview CSP, `noindex`, no console or CSP errors |
| Production deployment | `6Jjjqkmv1GSxLQ9hfJNTRCNTSCjK` |
| Previous production (rollback) | `5M4Bd5KBdDdGkjiYGBdBdDHnkw42` (f77a568). Git tag `release-2026-12-14-contact` |
| Change | Privacy notice rewritten; new cookies, safeguarding and HTML sitemap pages; accessibility statement rewritten; terms and inclusion built as unpublished drafts; route registry; footer policy links; animation pause control; enquiry form consent box replaced with a privacy note; CSP, COOP and Permissions-Policy headers; `noindex` on non-canonical hosts; structured data and home ground address; CI, weekly monitor, Dependabot |
| Live checks | Site audit (axe WCAG 2.2, headers, links, storage, third parties, overflow at 390 and 320): 24 pages, no failures. Lighthouse lab: 11 of 12 runs 100 in all categories; `/membership` mobile performance 99 |
| Infrastructure | No DNS, domain, plan or environment-variable changes |

### Closeout: dependencies, address and screen-reader fixes (14 December 2026)

| | |
|---|---|
| Commit | `659f892` on `main` (fast-forward from `32b2911`) |
| Preview checked | `8tniZyGCYPkeFrw1yeqpZ8w2uCy7`: 200, noindex, CSP, no console errors |
| Production deployment | `E8LAD6LdN8TaQHoHvTRrVYDLpn7x` |
| Previous production (rollback) | `2kh3kYYnvxTrMJjKtKrZvpDcxPcB` (32b2911) |
| Change | puppeteer-core 26.1.0 (dev; clears dev-only advisories); actions/checkout and setup-node v7; CI and monitor on Node 24; home ground corrected to Finny Bank Road; accessible name for the home "One club" heading; accessibility statement describes the screen-reader walk-through |
| Infrastructure | Duplicate Vercel project deleted. One TXT record added in Cloudflare for Search Console. No other DNS, domain, plan or environment changes |
| Live checks | Full site audit against production after deploy: 24 pages, no failures (axe WCAG 2.2, links, headers, storage, third parties, overflow); home JS 160 KB; CSP, COOP, X-Frame-Options and HSTS present; /terms and /inclusion 404 (drafts) |

### Accessibility statement: live VoiceOver testing (14 December 2026)

| | |
|---|---|
| Commit | `150c515` on `main` (fast-forward from `078542f`) |
| Preview | `CZPAZMX89NVETGiBzBjQgHny8DFo`: built and Ready |
| Production deployment | `HA3pnRFdYSJHNteqQ5JiDcXpDErd` |
| Previous production (rollback) | `HiW7dm7zi9TNr3UwzG8ZpT5oHqnq` (078542f) |
| Change | Accessibility statement only: records VoiceOver testing in Safari on macOS and states what has not been tested (NVDA/JAWS, iOS, disabled users, independent audit). No code or design change |
| Checks | `npm run check` passed; local site audit: 24 pages, no failures; live: new text present, key pages 200, CSP and HSTS present |
