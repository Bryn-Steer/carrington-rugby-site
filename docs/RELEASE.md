# Production release record

## Hosting

| | |
|---|---|
| Domain | `www.carringtonrugby.com`. The apex `carringtonrugby.com` redirects to www with a 307, set up in Vercel. DNS is on Cloudflare nameservers and is unchanged by this release. |
| Vercel project | `carrington-rugby-site` (team "bryn-steer's projects", Pro plan). The second project, `carrington-rugby-site-xqpn`, has no deployments and no domain. It was left untouched. |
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

Release details are added below as each release ships.
