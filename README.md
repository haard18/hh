# in-hq // dashboard

live dashboard for the **invention noveltyhq** founder hacker house (cohort
**alpha67**, bangalore). countdown, real-time activity, what's shipping, the
resident x feed, and a momentum leaderboard — in the cream / red / pixel design
language of [in-hq-web](../in-hq-web). **the feed is real**, pulled from x.

## run

```bash
npm install
npm run sync     # pull real tweets via `bird` -> lib/feed.generated.json
npm run dev      # http://localhost:3000
npm run build    # production build (reads the committed snapshot)
```

next 16 · react 19 · tailwind v4 · typescript.

## real data pipeline

```
data/roster.json ─┐
                  ├─> npm run sync (scripts/sync.mjs, uses `bird`) ─> lib/feed.generated.json ─> lib/data.ts ─> UI
x.com (via bird) ─┘
```

- **`data/roster.json`** — the roster you maintain by hand: names, x handles,
  projects, taglines. Add/remove builders here.
- **`scripts/sync.mjs`** (`npm run sync`) — for every handle it runs
  [`bird`](https://github.com/steipete/bird) `user-tweets`, keeps each builder's
  original tweets (drops retweets/replies), and derives:
  - the **on x** feed (most recent across the cohort),
  - the **activity** stream (tweets classified into ship / win / talk),
  - per-builder **momentum** (posts/day over 7 days) + engagement totals.
  It writes everything to **`lib/feed.generated.json`**.
- **`lib/data.ts`** — merges roster ⨯ snapshot into typed `builders`, `tweets`,
  `activity`, `projects()`, `leaderboard()`, `cohortStats()`.

`bird` reads your X session cookies from Chrome, so syncing only works on a
logged-in machine. The app itself only reads the committed JSON snapshot, so it
builds and deploys anywhere with **no secrets**. Re-run `npm run sync` (or wire
it to cron) whenever you want fresh data; the footer shows "last sync".

Timestamps are stored as both an absolute ISO and a baked relative `baseline`.
The server and first client paint render `baseline` (no hydration drift); once
mounted, `components/ui/TimeAgo.tsx` upgrades to a live, ticking relative time.

## refresh / edit

| want to…                    | do this                                        |
| --------------------------- | ---------------------------------------------- |
| pull the latest tweets      | `npm run sync`                                  |
| add / remove a builder      | edit `data/roster.json`, then `npm run sync`   |
| fix a name / tagline        | edit `data/roster.json`                         |
| change cohort dates / size  | edit `data/roster.json` → `cohort`             |

## sections

| section        | component                            |
| -------------- | ------------------------------------ |
| header + clock | `components/dashboard/DashHeader`    |
| live ticker    | `components/dashboard/Ticker`        |
| countdown      | `components/dashboard/Countdown`     |
| cohort stats   | `components/dashboard/StatStrip`     |
| momentum       | `components/dashboard/Leaderboard`   |
| activity       | `components/dashboard/ActivityFeed`  |
| on x           | `components/dashboard/TwitterFeed`   |
| what's shipping| `components/dashboard/BuildBoard`    |
| builders       | `components/dashboard/BuildersGrid`  |

## design language (from in-hq-web)

background `#ffebd2` · ink `#1f1f1f` · accent red `#f4382d` · inter + **pp neue
bit** pixel display (`.font-pixel`) · all lowercase · hairline bordered grids.
Tokens live in `app/globals.css` under `@theme`.
