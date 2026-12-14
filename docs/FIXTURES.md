# Fixtures, results and the league table

All match data lives in `content/fixtures.ts`:

- `season`: every Carrington league match for 2026/27, played and still to come.
- `leagueTable`: the table as the league publishes it, plus the date it applies to (`asOf`).
- `homeGround`: Trafford MV, Finny Bank Lane, M33 6LR.

## Where the data comes from

| What | Source |
|---|---|
| Dates, opponents, home/away, scores, the table | The league's own site: [NOWIRUL Division 5 East](https://www.nowirul.org.uk/nowirul.nsf/URL/JGOH-DVQKA2/). The league takes its data from the RFU's Game Management System (GMS). |
| Kick-off times, the home ground | The club's own Instagram matchday posts ([@carrington_rufc](https://www.instagram.com/carrington_rufc/)). |

Never fill in a kick-off time, venue, match report or player statistic that neither source has published. Upcoming fixtures show "KO tbc" until the club posts a time.

**Known question:** on 31 Oct 2026 the league listed Carrington v Broughton as a home game, but the club's matchday post says it was played away at Broughton (Yew Street, M7 2HL). The site follows the club's post. The return fixture on 13 Feb 2027 may also be reversed. `npm run content:check` lists both.

## What updates by itself

The homepage and `/fixtures` work out "latest result", "next up", "result to follow" and "coming up" from **today's UK date**. Nothing is hand-picked. Both pages rebuild at most once an hour (`export const revalidate = 3600`), so:

- the day after a match, it drops out of "next up" and the following fixture takes its place;
- until its score is entered, it shows in the results table as "Result to follow";
- once the score is added to `season` and deployed, it becomes the homepage's latest result, the scoreboard moves along, and the results count updates.

## After each match

1. Run `npm run league:check`. It downloads the league page and lists every difference from `content/fixtures.ts`, such as a new result, a changed date, a postponement or a table change. It only reads; it never edits.
2. Copy the new result into `season`, and the table into `leagueTable` with its new `asOf` date. Add the kick-off only if the club posted it.
3. Run `npm run check`; the tests confirm Carrington's record adds up to its row in the table.
4. Deploy (a push to `main`).

## Can the site fetch this automatically?

We looked into this on 14 Dec 2026. Short answer: **not from an authorised feed at no cost, yet.**

- **RFU / GMS:** there is no public fixtures or results API for rugby clubs. The RFU offers GMS data on club websites through its own free club-website product, not as an embeddable feed for an independent site. England Hockey runs a permissioned GMS feed for hockey clubs; no rugby equivalent was found.
- **NOWIRUL:** the league publishes ordinary web pages with no feed, API or published terms on reuse (the site has no robots.txt). Reading the page works technically (that is what `league:check` does, on demand, for a person to review), but having the live site fetch and republish it automatically would rely on the league's page layout and on reuse it has not explicitly authorised.
- **Paid platforms** such as Pitchero can sync league data automatically, but they are a separate club website with a subscription.

**Recommended next step:** ask the NOWIRUL competition secretary (listed on the division page) whether the club may display the division's results and table on its own site, fetched automatically. With a yes, the existing parser (`lib/nowirul.ts`, unit-tested) can be called from the homepage and `/fixtures` with hourly revalidation. Keep the content file as the fallback whenever the league page can't be read or fails validation. No new service or cost would be involved.
