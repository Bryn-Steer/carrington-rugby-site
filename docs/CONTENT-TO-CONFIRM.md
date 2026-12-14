# Content to confirm with Carrington RUFC before launch

Every fact on the site carries a status in `content/*.ts`. Run `npm run content:check` for the live list; this document adds the context behind each item.

- **Hidden in production** (`unconfirmed`): not shown on a production build until confirmed.
- **Shown, needs confirming** (`existing`): already published on the v1 live site, so it stays visible. Each still needs a club sign-off. In `npm run dev` these are outlined with a dashed gold border; unconfirmed items get a dashed red border. Hover an outlined item to see its source.

To mark something confirmed, change its `status` to `"verified"` in the relevant content file.

## Priority 1: facts a new player relies on

| Item | Currently shown | Why it needs checking |
|---|---|---|
| Training venue | Hidden; "email us for this week's venue" | Sources conflict. v1: Partington Sports Village, M31 4RB. The club's Instagram (7 Jul 2026): **pre-season** at Flixton Fields, opposite The John Alker, M41 6QY. FYB (2023): Flixton fields, and winter training moves. Confirm where training is this winter. |
| Training time | Wednesdays, 7:00pm to 8:30pm | From the v1 site. The v3 closing line "Wednesday. Seven o’clock. Bring your boots." is written for this time: if it changes, update `Closing` in `components/blocks.tsx`. |
| Cost to try | "Free to come and try" | v1 listed training as "Free". Confirm, and supply membership categories and annual subs for the Membership page (currently a hidden placeholder). |
| Home ground | **Verified 14 Dec 2026:** Trafford MV, Finny Bank Road, M33 6LR (corrected from "Lane" on 14 Dec 2026: club posts say Lane, but the postal address, FSA, CAMRA and Trafford MV all give Road) | The club's Instagram (24 Sep 2026) announced the new ground share with Trafford MV; every home matchday post since gives the same address. The old v1 address (Banky Lane, Ashton on Mersey RUFC) is no longer used anywhere. |
| Kick-off time | **Verified:** "confirmed with each fixture"; recent home games 2:15pm | Taken from the club's 2026/27 matchday posts. Upcoming fixtures show "KO tbc" until the club posts a time. |
| Contact email | **Confirmed by the club (14 Dec 2026):** carringtonrufc@gmail.com | The club's preferred address for all enquiries. Instagram (@carrington_rufc) is offered alongside it for quick questions. Set in `channels` in `content/club.ts`. |
| Phone number | None shown | v1 showed a placeholder (0161 123456). Pitchero lists an official's personal mobile, which has deliberately not been republished. Add a club number only if the club wants one. |

## Priority 2: people, league and sponsors

| Item | Status | Notes |
|---|---|---|
| Captain "Alex", vice-captain "Tom" | Shown | First names only, from the v1 About page. Confirm full names, the season, and consent to be named. |
| Chairman Stuart Brame | Verified | Pitchero officials list, consistent with v1. |
| Main contact Adam Brame | Hidden | Club FYB profile (2023). |
| League and division (2026/27) | **Verified:** NOWIRUL Division 5 East | League site. See `docs/FIXTURES.md`. |
| 2026/27 fixtures, results and table | **Verified:** all 20 league matches and the table | From the league site, with kick-off times only from the club's own posts. Two Broughton fixtures have a home/away question: see `npm run content:check`. |
| Xamax (shirt sponsor) | Hidden | Name is visible on match shirts in club photos. Confirm the company, logo files and permission. |
| Whittakers Fish & Chips (front row sponsor) | Hidden | Historical Pitchero listing. |
| Hartford Preschool (sponsor of the backs) | Hidden | Historical Pitchero listing. |
| Sport England | Hidden | The logo appeared in the v1 partner strip. Display only if the club has had Sport England funding and permission to use the mark. |
| X / Twitter @Carringtonrufc | Hidden | Listed on Pitchero; check it is still active. |
| Instagram @carrington_rufc | Verified | Active, posting 2026/27 matchday news. |

## Priority 3: editorial

| Item | Notes |
|---|---|
| Four v1 articles | Lightly edited for clarity and UK house style. Byline changed from "Bryn Steer" to "Carrington RUFC": confirm the club is happy with that. |
| "From 'I'll just watch' to 'see you at training'" | The v1 article accidentally repeated the body of article 1. A new body was written from its introduction and **needs the author's review**. |
| Archive stories (2015/16 title, 2015 Funday, Unders v Overs) | Based only on headlines and taglines from the club's Pitchero news. The Funday article uses a later summer-social photo; swap in a Funday photo if one exists. |
| Club history | Paraphrased from the club's own history text (FYB profile). Dates are given only where the club published them. |
| Mission and vision | From the v1 About page; "all ages" removed because only a senior men's team is verified. |
| Privacy notice | Plain-language draft. The committee should review it and confirm who handles enquiries and how long messages are kept. |

## Removed from v1 (not carried over)

- **Testimonials** from "Albert", "Hugo" and "Chris". These could not be verified as real members. Reinstate only with real quotes and consent.
- **Statistics** ("36 Pigs in the Pen", "1,464 games played", "1,000,000 pints drunk"): unverifiable and decorative.
- **Template content still live on v1**: `/event-details` ("Zunzo Fun Run 2023", $45 tickets, a Pennsylvania address), running-club copy on the About page ("vibrant running community"), the Zunzo/"Spotify"/"Slack" partner logos in template sections, and the login, register and cart modals, which did nothing.
- **Stock photography**: the v1 hero shows Cape Town Stadium. All template runner and product imagery has been dropped.
- **Summer Event 2026 (20 June 2026)**: this date has passed. The photo is reused in Community.

## Brand assets requested

- The crest as vector artwork (SVG, AI or EPS). The best available raster is 461 × 518 px, which is fine for the website but not for print.
- The shirt sponsor's logo files, if the sponsorship is confirmed.
