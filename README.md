<img src="public/logo.svg" alt="Hourtown logo" width="72" height="72">

# Hourtown

**Your year in time, built as a tiny city you can explore.**

Hourtown turns your 2026 calendar and your Netlify deploys into a small 3D town. Every meeting becomes a tower, the rest of your plans become little houses, focus time grows into parks, cancelled meetings turn to ruins, and every site you shipped rises as a tall glowing tower in a Netlify district. Press **Tour the year** and the camera flies month by month, from a winter morning to a snowy December night, ending on the Mayor's report. Then download a postcard of your city, share it, or compare it with a friend's.

[Live site](https://hourtown.netlify.app) · [Sample city](https://hourtown.netlify.app/sample) · Built for Netlify Unwrapped (Week 2 — Year in review)

## The problem
A 1-hour weekly sync is 52 hours a year — more than a full work week. Calendars show one week at a time, and year-end wraps show stat cards you forget in a day. Nobody actually sees where their year went.

## What it does
`DROP YOUR CALENDAR → YOUR CITY BUILDS → TAP A TOWER → SEE THE REAL HOURS → SHARE YOUR CITY`

- Works with any calendar app that exports `.ics` (Google, Apple, Outlook and more), in any time zone, no account needed.
- Drop a `.ics` or Google Calendar `.zip` export — it's read in your browser.
- AI sorts your events into towers, houses, parks, ruins and beaches.
- Drag the month slider: the light, the city and the numbers follow.
- Connect Netlify to see what you shipped next to where your time went.
- Press **Tour the year**: the camera flies month by month while captions read your real numbers, ending on the Mayor's report.
- Download a **postcard PNG** of your city and its stats.
- Share your city with one link, and **compare** two shared cities side by side.

## Judge path, 60 seconds
1. Open the live site → **See a sample city**.
2. Watch the year build, then tap the tallest tower.
3. Press **Tour the year** and watch the flythrough (about 40 seconds) end on the Mayor's report.
4. Press **Postcard PNG** to download the city with its stats.
5. Press **Build my city** and drop your own calendar export (`.ics`, or Google's `.zip`).
6. **Connect Netlify** to grow your own shipping district, then **Share my city** and open the link in a private window.
7. On a shared city, press **Compare with another city** and paste a second link to see both side by side.

## What's real
Everything except the labelled sample city. See [REAL_VS_MOCKED.md](REAL_VS_MOCKED.md).

## How it uses Netlify
| Primitive | What it does | File |
|---|---|---|
| AI Gateway | Sorts event titles into building types; writes the Mayor's report | `netlify/functions/classify.mjs`, `netlify/functions/report.mjs` |
| Netlify Database | Stores city summaries for share links | `netlify/functions/cities.mjs` |

## Privacy
Your calendar file never leaves your browser. Only short event titles are sent to the AI to sort them. Only the city summary is saved when you share, and you can delete it any time. Full details on the in-app Privacy page.

## Architecture
```
Browser (React + React Three Fiber) → Netlify Functions → AI Gateway / Netlify Database
Browser → Netlify API (your own read-only token, never sent to our server)
```

## Tested, not claimed
`npm run verify` (lint with zero warnings, 123 Vitest tests in 20 files, production build) passes. The tests check:

- **Calendar parsing** on hand-written fixtures: weekly/monthly recurrences, overrides, deleted and cancelled instances, all-day and multi-day events, DST changes, UTC / Los Angeles / Lagos time zones, Google's multi-calendar `.zip`, files with no time zone data, wrong files.
- **Honest AI:** model output is schema-checked; categories come from a fixed list; report text may not contain any digit or month name of its own (every number is a placeholder the app fills from the summary); AI failure falls back to labelled rules.
- **Privacy and storage:** at most 80 titles of 80 characters go to AI; a shared city must match the exact summary shape (extra fields anywhere are rejected); delete keys are stored only as hashes and checked in constant time.
- **One source of truth:** card, insight and list numbers equal the summary; the city layout is deterministic; the sample city's totals are locked.
- **Netlify district:** only ready production deploys count, in the viewer's own month, from recorded API-shaped fixtures.
- **Tour, postcard and compare:** tour captions name the real hours of each month's tallest tower and end on the report; an empty month says so instead of inventing anything; postcard tiles equal the title card's numbers; compare accepts only real share links.

Checked live on https://hourtown.netlify.app: AI sorting and the report through AI Gateway, rate limiting (HTTP 429), save / open / delete of a shared city on Netlify Database, `noindex` on shared pages, Netlify sign-in with a real account, a real calendar export, and the tour, postcard download and `noindex` compare pages.

## Run it locally
```bash
npm install
npm run dev
npm run verify
```

## Known limits
- The year in review is 2026 by default; other years in your file can be picked, within five years back and one ahead.
- Event titles are sent to AI (max 80, trimmed). If you'd rather not, the city still builds with simple rules when AI is unavailable, but there is no "rules only" switch yet.
- Shared cities show building names. When AI is unavailable those names are your event titles, which can include people's names; the share panel asks you to check them in List view first.
- Netlify district counts the 30 most recently active sites at most, and the 6 busiest are shown.
- AI and the database share a free monthly credit budget, so AI sorting has a daily cap; past it, cities are sorted with rules and say so.
- The 3D city needs WebGL; without it you get the same numbers as a table, but no tour or postcard.
- Compare works with shared links only, so both cities must be shared first.

## Roadmap
1. A "year so far" city that grows through 2027.
2. Team cities.
3. Direct calendar connect.
