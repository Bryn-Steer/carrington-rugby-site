# URL changes and redirects

Every URL published by v1 keeps working. Redirects are permanent (HTTP 308) and are defined in `next.config.ts`. All of them were tested against the production build.

| v1 URL | v2 destination | Notes |
|---|---|---|
| `/` | `/` | Unchanged |
| `/about` | `/about` | Unchanged |
| `/contact` | `/contact` | Unchanged |
| `/blog` | `/news` | |
| `/blog-single` | `/news/your-first-rugby-session` | |
| `/blog-single2` | `/news/no-experience-no-problem` | |
| `/blog-single3` | `/news/more-than-rugby` | |
| `/blog-single4` | `/news/from-watching-to-training` | |
| `/event` | `/fixtures` | |
| `/event-details` | `/fixtures` | v1 served template "Zunzo Fun Run" content here |
| `/homev2`, `/homeV3` | `/` | Unused template homepages |

## New pages in v2

`/history`, `/teams`, `/fixtures`, `/training`, `/membership`, `/news/[slug]`, `/community`, `/volunteer`, `/sponsors`, `/privacy`, `/accessibility`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`.

Any other unknown URL returns a branded 404 page with links to the main sections.
