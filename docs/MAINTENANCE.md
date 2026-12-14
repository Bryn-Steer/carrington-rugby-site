# Maintenance and monitoring

What keeps the site healthy, what runs automatically and what a person does.

## Automatic

| What | Where | When |
|---|---|---|
| Typecheck, lint, unit and content tests, secret scan, dependency audit, build, full site audit (sitemap, links, metadata, headers, WCAG 2.2 AA with axe-core, reflow at 320px, reduced motion, no cookies or third-party requests, JS budget) | `.github/workflows/ci.yml` | Every pull request and push to `main` |
| Live audit of www.carringtonrugby.com, TLS certificate and domain expiry, results awaiting publication | `.github/workflows/site-monitor.yml` | Mondays 07:00 UTC, or run by hand |
| Dependency updates as pull requests | `.github/dependabot.yml` | Weekly (npm), monthly (Actions) |
| League check (results, fixtures, table) | `.github/workflows/league-check.yml` | Off until NOWIRUL gives permission; see `docs/FIXTURES.md` |

All workflows have read-only permissions except the league check, which can open a pull request or issue. Nothing merges itself: a person reviews and merges to `main`, which deploys through Vercel. GitHub Actions is free for public repositories.

## By hand

| How often | Task |
|---|---|
| After each match | `npm run league:check -- --write`, review, merge (see `docs/FIXTURES.md`). |
| Weekly | Glance at the Monday monitor run and any Dependabot pull requests. |
| Monthly | Check the Vercel usage page stays within the plan's included credit. Check the club's Instagram for changes to kick-offs, training or contact details. Review Search Console, Bing Webmaster Tools and the Google Business Profile. |
| Quarterly | Run Lighthouse on `/`, `/fixtures` and `/membership` (mobile). Review `npm run content:check` with the club. |
| Every six months | Review the cookie notice, accessibility statement and safeguarding page. |
| Yearly | Review the privacy notice and the committee compliance pack, rotate who has access to GitHub, Vercel, Cloudflare, Search Console, Bing, the Business Profile, the club Gmail and Instagram, and confirm domain auto-renewal (on; renews 18 April) and that the payment card is in date. |

## Search Console, Bing and Google Business Profile

Set up on 14 December 2026:

- **Google Search Console:** domain property `carringtonrugby.com`, verified by a `google-site-verification` TXT record in Cloudflare. Don't delete that record. The XML sitemap is submitted. More owners can be added under Settings → Users and permissions without touching DNS.
- **Bing Webmaster Tools:** imported from Search Console; sitemap and all public URLs submitted.
- **Google Business Profile:** the existing "Carrington RUFC" listing, managed but not yet verified (video verification at the ground). Address and phone decisions are with the committee.

Check all three monthly (see the table above). The `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` environment variables remain available as an alternative meta-tag method but aren't needed.

## Dependencies

Dependabot opens pull requests weekly (npm) and monthly (Actions). Review each one: security fixes first, then grouped minor and patch updates once CI passes. Take a major upgrade only for a reason (a fix you need or an end of support), test it on a preview, and never merge one that fails CI. Majors of `typescript` and `@types/node` are ignored in `.github/dependabot.yml` until the toolchain and Vercel's Node runtime catch up. CI and the monitor run on Node 24, the same major as production.

## Running the audit locally

```sh
AUDIT_FAST_IMAGES=1 npm run build
npx next start --port 3217 &
node scripts/site-audit.mjs http://localhost:3217
```

`AUDIT_FAST_IMAGES=1` serves WebP only, because cold AVIF encoding is slow on a laptop. Against production: `node scripts/site-audit.mjs https://www.carringtonrugby.com`.

## Recovery

- **Bad deploy:** Vercel → project `carrington-rugby-site` → Deployments → the previous production deployment → Instant Rollback. Deployment IDs for each release are in `docs/RELEASE.md`.
- **Rebuild from scratch:** clone `Bryn-Steer/carrington-rugby-site`, `npm ci`, `npm run build`. Release tags (`release-*`) mark each production release. A new Vercel project needs only `framework: nextjs` (already in `vercel.json`); the site has no required environment variables.
- **What GitHub doesn't hold:** camera originals, DNS (Cloudflare), the domain registration, the Vercel project settings and the club's Gmail and Instagram accounts. The private handover pack lists who controls each.
