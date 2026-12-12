# Deployment checklist

The live site (www.carringtonrugby.com, Vercel project `carrington-rugby-site`) still runs v1 from `main`. Nothing has been deployed or pushed. Work through this list with Xorify sign-off before switching.

## Before deploying

- [ ] Club has reviewed `docs/CONTENT-TO-CONFIRM.md`, and statuses are updated in `content/*.ts`.
- [ ] `npm run content:check -- --strict` passes, or every remaining hidden item is accepted as hidden.
- [ ] Training venue and home ground confirmed (see Priority 1).
- [ ] Contact mailbox confirmed. Decide on the form delivery method:
  - Default: the form opens the visitor's email app (no service, no cost).
  - Optional: set `NEXT_PUBLIC_FORM_ENDPOINT` to a JSON form endpoint (a Formspree or Basin free tier, or a Vercel function) so messages arrive without the visitor's email app.
- [ ] `npm run check` passes (type-check, lint, unit tests, content report).
- [ ] `npm run build` succeeds.

## Vercel

The project changes framework from Create React App to Next.js.

- [ ] Push `redesign-v2` and open a pull request into `main`. Vercel creates a **preview deployment**: review it there first.
- [ ] Vercel project settings, **Build & Output**: Framework preset **Next.js**, build command `next build`, output directory default (clear the CRA `build` override if one is set). Node.js 20 or later.
- [ ] Environment variables (Production and Preview): `NEXT_PUBLIC_SITE_URL=https://www.carringtonrugby.com`; `NEXT_PUBLIC_FORM_ENDPOINT` if used. Leave `NEXT_PUBLIC_SHOW_UNCONFIRMED` unset in production.
- [ ] To show the club unconfirmed content in a review deploy, set `NEXT_PUBLIC_SHOW_UNCONFIRMED=true` on **Preview only**.
- [ ] Merge to `main` to release. Rollback: promote the previous deployment in Vercel (instant).

## After deploying

- [ ] Smoke test: home, Join the club form (send a real test message), Training, Fixtures, mobile menu.
- [ ] Check redirects: `/blog`, `/blog-single`, `/event`, `/event-details` and `/homev2` should all return 308 to new pages (see `docs/REDIRECTS.md`).
- [ ] Google Search Console: verify the domain, submit `https://www.carringtonrugby.com/sitemap.xml`, and request indexing of the homepage.
- [ ] Create or claim a **Google Business Profile** for the club (sports club category), with training times and the confirmed address. This is the biggest local-search win.
- [ ] Update the Pitchero site and the Instagram and Facebook bios to link to the new site. Pitchero still shows 2018/19 data.
- [ ] Run Lighthouse on the live URL and compare with `docs/AUDIT.md`.
- [ ] No DNS changes are required: the domain already points at this Vercel project.
