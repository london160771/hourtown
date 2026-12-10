<img src="public/logo.svg" alt="Hourtown logo" width="72" height="72">

# Hourtown

**Your year in time, built as a tiny city you can explore.**

Hourtown turns your 2026 calendar and your Netlify deploys into a small 3D town. Every recurring meeting becomes a tower, focus time grows into parks, cancelled meetings turn to ruins, and every site you shipped rises in a glowing Netlify district. Drag through the months and watch the city build itself, from a winter morning to a snowy December night.

[Live site](https://hourtown.netlify.app) · [Sample city](https://hourtown.netlify.app/sample) · Built for Netlify Unwrapped (Week 2 — Year in review)

## The problem
A 1-hour weekly sync is 52 hours a year — more than a full work week. Calendars show one week at a time, and year-end wraps show stat cards you forget in a day. Nobody actually sees where their year went.

## What it does
`DROP YOUR CALENDAR → YOUR CITY BUILDS → TAP A TOWER → SEE THE REAL HOURS → SHARE YOUR CITY`

- Works with any calendar app that exports `.ics` (Google, Apple, Outlook and more), in any time zone, no account needed.
- Drop a `.ics` or Google Calendar `.zip` export — it's read in your browser.
- AI sorts your events into towers, parks, ruins and beaches.
- Drag the month slider: the light, the city and the numbers follow.
- Connect Netlify to see what you shipped next to where your time went.
- Share your city with one link.

## Judge path, 60 seconds
1. Open the live site → **See a sample city**.
2. Watch the year build, then tap the tallest tower.
3. Drag the slider to June, then back to December.
4. Press **Build my city** and drop your own calendar export.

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
[Fill in after tests pass: what the tests prove and the real count.]

## Run it locally
```bash
npm install
npm run dev
npm run verify
```

## Known limits
[Fill in honestly before submission.]

## Roadmap
1. A "year so far" city that grows through 2027.
2. Team cities.
3. Direct calendar connect.
