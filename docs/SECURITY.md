# Security

How the site is protected and why each choice was made. Reviewed 14 December 2026.

## What there is to attack

The site is static: every page is generated at build time (two pages regenerate hourly from the same code). There is no database, no login, no API route, no server-side form handler and no user-supplied HTML. The enquiry forms build a `mailto:` link in the visitor's browser; nothing is posted to the site. The attack surface is the hosting account, the GitHub repository and the build pipeline, more than the pages themselves.

## Headers (next.config.ts)

| Header | Value | Why |
|---|---|---|
| Content-Security-Policy | `default-src 'self'`, no third-party origins, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `frame-src 'none'`, `upgrade-insecure-requests` on Vercel | Everything the site loads is its own. |
| — script-src | `'self' 'unsafe-inline'` | Next.js streams page data in per-page inline scripts. Nonces would force every page to render per request, losing static generation and the CDN cache, so this follows the Next.js guide for static sites. Risk is low: there is no user-generated content to inject into. Revisit if Next's experimental SRI matures to cover inline scripts. |
| X-Frame-Options | `DENY` | Clickjacking (legacy browsers; CSP `frame-ancestors` for the rest). |
| X-Content-Type-Options | `nosniff` | MIME sniffing. |
| Referrer-Policy | `strict-origin-when-cross-origin` | Other sites see only the origin. |
| Cross-Origin-Opener-Policy | `same-origin` | Isolates the browsing context from pages it opens. |
| Permissions-Policy | camera, microphone, geolocation, payment, USB, sensors, Topics and others all off | The site needs none of them. |
| X-Robots-Tag | `noindex, nofollow` on every host except www.carringtonrugby.com | Keeps the `*.vercel.app` aliases and previews out of search results. |
| Strict-Transport-Security | Vercel default, `max-age=63072000` | `includeSubDomains` and `preload` are deliberately not set: they would bind every current and future subdomain of carringtonrugby.com (DNS is on Cloudflare and managed separately) to HTTPS, and preload is hard to undo. Revisit only with the domain owner. |

Preview deployments additionally allow Vercel's comments toolbar (`vercel.live`). Preview deployments are behind Vercel Authentication (Standard Protection), so they aren't public; `robots.txt` and `X-Robots-Tag` are not access control.

`tests/compliance.test.ts` fails if a header disappears, the CSP gains a wildcard or `unsafe-eval`, or HSTS is changed in code. `scripts/site-audit.mjs` checks the headers on the running site.

## Other controls

- **Links that open a new tab** use `rel="noopener noreferrer"` (checked by the site audit).
- **Form input** is validated client-side and only ever becomes the text of an email in the visitor's own app. A honeypot field discards bot submissions.
- **Source maps** are not published for production (`productionBrowserSourceMaps` is off).
- **Secrets:** the site needs none at runtime. `scripts/secret-scan.mjs` (run by the tests and CI) fails on anything that looks like a credential or a UK mobile number in a tracked file. A full-history scan on 14 Dec 2026 found no credentials.
- **Dependencies:** `npm audit` reports no known vulnerabilities in the site's dependencies. CI fails on high or critical advisories in production dependencies; Dependabot proposes updates weekly for review.
- **Camera originals** stay in git-ignored `assets-src/originals/`; published photos have EXIF and location data stripped.

## Known issues needing a decision

- `legacy/` holds the archived v1 source, including a commercial template and 101 known-vulnerable development dependencies. It is never built or deployed, but it is public. See the private handover pack for the recommendation.
- A second Vercel project, `carrington-rugby-site-xqpn`, is connected to this repository and builds every push. Its `*.vercel.app` address serves a public copy of the site (now `noindex`).

## Reporting a vulnerability

Email carringtonrufc@gmail.com with the subject "Security". Please don't test against the live site beyond what's needed to show the issue.
