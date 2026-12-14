# Fixtures, results and the league table

All match data lives in **`content/data/season-2026-27.json`**. `content/fixtures.ts` reads it and works out everything the pages show.

| Field | Meaning |
|---|---|
| `matches[]` | Every Carrington league match: `date`, `opponent`, `venue` **as the league lists it**, and once played `outcome`, `score` or `walkover`. `state` is set if the league marks it postponed, cancelled or abandoned. |
| `matches[].club` | The club's own announcement: the Instagram `post` link, the date it was `posted`, and the `venue`, `kickoff` and `detail` it gave. Kick-off times come **only** from here. |
| `matches[].query` | An open question for the club. While set, the site shows "Venue tbc". |
| `table` | The league table and the date of the latest games it includes (`asOf`). |
| `checked` | When the file was last compared with the league page. |
| `log[]` | Every update: the date, who or what made it, the source and what changed. |

## Where the data comes from

| What | Source |
|---|---|
| Dates, opponents, home/away, scores, the table | The league's own site: [NOWIRUL Division 5 East](https://www.nowirul.org.uk/nowirul.nsf/URL/JGOH-DVQKA2/). The league takes its data from the RFU's Game Management System (GMS). |
| Kick-off times, the home ground | The club's own Instagram matchday posts ([@carrington_rufc](https://www.instagram.com/carrington_rufc/)). |

Never fill in a kick-off time, venue, match report or player statistic that neither source has published. Upcoming fixtures show "KO tbc" until the club posts a time.

## When the club and the league disagree

The site never picks a side. If the club's post gives a different home/away from the league's listing, or a `query` is open, the match shows **"Venue tbc"** in the results, fixtures and homepage scoreboard. Its structured data then names both teams without saying which is at home. `npm run league:check` and `npm run content:check` list every open question.

Open now:

- **31 Oct 2026 v Broughton (won 36–13):** the league lists Carrington at home; the club's matchday post said away at Broughton RUFC, Yew Street, M7 2HL.
- **13 Feb 2027 v Broughton:** the league lists it away; because of the above, the venue needs confirming.

To resolve one, correct the `club.venue` or delete the `query` once the club confirms. If the league's listing is wrong, ask the league to correct it.

## What updates by itself

The homepage and `/fixtures` work out "latest result", "next up", "result to follow" and "coming up" from **today's UK date**. Nothing is hand-picked. Both pages rebuild at most once an hour (`export const revalidate = 3600`), so:

- the day after a match, it drops out of "next up" and the following fixture takes its place;
- until its score is entered, it shows in the results table as "Result to follow";
- once the score is added to the JSON file and deployed, it becomes the homepage's latest result, the scoreboard moves along, and the results count updates.

## After each match (the current, manual workflow)

1. Run `npm run league:check`. It reads the league page and lists every proposed change: new results, score corrections, date changes, postponements and cancellations, new or missing fixtures, and table changes. Items marked ⚠️ need a person's judgement. It also lists open club/league disagreements.
2. If the changes look right, run `npm run league:check -- --write --by "Your name"`. This updates the JSON file and adds a `log` entry with today's date, the source and each change. League facts are updated; club announcements and open queries are never touched.
3. Check the club's Instagram for that match. Add a kick-off or post link under `club` only if the club announced it. If the club's post contradicts the league, the site switches to "Venue tbc" by itself.
4. Run `npm run check`. The tests confirm Carrington's record adds up to its row in the table; if the league has updated one but not the other, wait and re-run.
5. Commit and push to a branch. Vercel builds a preview to look at. Merging to `main` publishes.

## Automated checks (GitHub Actions, ready but switched off)

`.github/workflows/league-check.yml` runs the same check on GitHub's servers and turns any changes into a **pull request** for review. The PR comes with the report (⚠️ items and open questions included), the result of the site's tests, and a Vercel preview of the site with the change. Nothing is published until a person merges it.

- **Runs:** Saturday 19:00 and Sunday 10:00 (UTC), plus by hand from the Actions tab.
- **Switched on by:** the repository variable `NOWIRUL_AUTOMATION=enabled`. Without it, only hand-started runs happen. **Do not set it until NOWIRUL has agreed** (see `docs/NOWIRUL-PERMISSION-REQUEST.md`).
- **One-time GitHub setting:** Settings → Actions → General → "Allow GitHub Actions to create and approve pull requests". Without it, the check opens an issue with the same report instead.
- **Safety:** if the league page can't be read or looks wrong, the run fails and proposes nothing. Existing results are never deleted automatically.
- **Cost:** none. GitHub Actions is free for public repositories, and two short runs a week plus the occasional preview build sit well inside the existing Vercel Pro plan.

## What about Instagram?

Instagram can't be read automatically without the club's permission through Meta's official API: Instagram's terms forbid scraping. Two options:

- **Now:** add the club's announcement to `matches[].club` by hand when checking a match (step 3 above). The check then compares it with the league automatically.
- **Later, free, if the club wants it:** the club owns the account, so it can grant read access to its own posts through the official Instagram API with Instagram Login. That needs a Professional (Business or Creator) account and a Meta developer app with a long-lived token stored as a GitHub secret. A workflow step could then list new matchday posts in each PR for comparison. Captions are free text, so a person would still confirm what each one says.

## Why the site doesn't fetch the league live

Researched on 14 Dec 2026:

- **RFU / GMS:** no public fixtures or results API for rugby clubs. GMS data reaches club websites only through the RFU's own club-website product.
- **NOWIRUL:** plain web pages with no feed and no stated terms of reuse. Automated retrieval and republishing need the league's agreement, hence the request.
- **Paid platforms** such as Pitchero sync league data, but they are a separate club website with a subscription.

Even with permission, proposing changes as reviewed pull requests is safer than reading the league page live on every visit. Fixture times, venue questions and the club's own posts still need a person's eye, and a change to the league's page layout can't then break the live site.
