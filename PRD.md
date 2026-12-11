# PRD — Hourtown

**Your year in time, built as a tiny city you can explore.**

| | |
|---|---|
| **Status** | Final — build against this |
| **Version** | 1.0 |
| **Date** | 2026-12-10 |
| **Owner** | Adesope (Ayyoweb3) |
| **Product type** | Public web app — anyone can use it, with any calendar, no account needed. The hackathon is the launch, not the audience. |
| **Hackathon / track** | Netlify Unwrapped — Week 2 (Track 2) — theme: **Year in review** — primitives: **AI Gateway + Database** |
| **Official deadline** | Dec 14, 2026, 11:59 PM PT = **Dec 15, 2026, 08:59 WAT** |
| **Internal cutoff** | **Dec 14, 2026, 11:00 PM WAT** (submission done by then) |
| **Links** | Repo: https://github.com/london160771/hourtown · Live: https://hourtown.netlify.app · Sample city: https://hourtown.netlify.app/sample |
| **Look reference** | `docs/prototype.html` (open it in a browser — this is the target look and feel) |

> **This file is the only source of truth for requirements.** Agents read the relevant section before building and cite it (e.g. "PRD §10"). The PRD is corrected by evidence: when reality disagrees, fix this file and log it in §16.
> Use simple words. Every section must be specific enough to build and test against.

---

## 1. One-line definition

Hourtown is a year-in-review web app that turns your 2026 calendar (and, optionally, your Netlify deploys) into a small 3D city you can explore, instead of a grid of events or a set of stat cards you forget in a day.

**Memorable flow (use it everywhere — code, UI, README, posts):**

```
DROP YOUR CALENDAR → YOUR CITY BUILDS → TAP A TOWER → SEE THE REAL HOURS → SHARE YOUR CITY
```

---

## 2. The story

- **Act 1 — The invisible year.** Calendars show one week at a time. Year-end wraps show a few stat cards. Nobody actually *sees* where 2026 went.
- **Act 2 — Drop your calendar.** One `.ics` file. The city rises month by month, from a winter morning to a snowy December night.
- **Act 3 — It's your real year.** Tap the tallest tower: "Weekly sync — 48 hours." Connect Netlify and every site you shipped rises in a glowing teal district.
- **Act 4 — It holds up.** Wrong file, empty calendar, AI down, no 3D support — the app still tells the truth and still works.
- **Act 5 — Share it.** One link. A friend opens your city.
- **Close.** "Your calendar shows where your hours are. Hourtown shows what they built."

---

## 3. Problem

**Tiny scenario with numbers:** a 1-hour weekly sync is 52 hours a year — more than a full work week. Add a 30-minute daily standup (about 125 hours a year) and that's over four work weeks spent in two meetings. No calendar view makes that visible.

**Why it happens:** calendars are built for planning the next week, not for looking back at a year. Existing year-in-review tools turn the data into numbers on cards, which people skim once and forget.

**Who feels it:** anyone with a busy work calendar — builders, managers, founders, freelancers. Once a year (now, in December) they wonder where the year went.

---

## 4. Insight and core guarantee

**Insight:** you can't make people read a year of numbers. But you can turn those numbers into a place they want to explore and share.

**Core guarantee:** **Every building in the city comes from your real data, and your raw calendar is never stored.**

---

## 5. The gap

**Today:** calendar year-in-review tools (Reclaim Recapped, Carly AI Wrapped, Calendar Review) show stat cards. "World" visualizations of activity exist for code and chat (GitHub repos as a city, Twitch chat as a kingdom).
**What's missing:** a world built from your *time* — and a view that puts time spent next to things shipped.

| Existing tool | What it owns | How Hourtown differs |
|---|---|---|
| Reclaim Recapped / Carly AI Wrapped / Calendar Review | Calendar stats as cards | Hourtown makes the same kind of data into an explorable, shareable city |
| GitHub-repo cities | Code activity as a world | Hourtown is built from calendar time, plus Netlify shipping |
| Spotify Wrapped | Music year review | Different data, same "share your year" moment |

**We must not be:** another stat-card wrap, another chart dashboard, another GitHub city.

---

## 6. Users and jobs to be done

| User | Needs | Success looks like |
|---|---|---|
| Anyone with a calendar (primary) — professionals, students, freelancers, founders, any country, any calendar app | See where their year went, without setup or an account | Drops a file, sees their city in < 30 s |
| Builder on Netlify | See what they shipped next to where their time went | Connects their own Netlify account, sees their sites as a district |
| Friend / teammate | Open a shared city | Link opens a read-only city, no signup |
| First-time visitor who just wants to look | Understand the idea before sharing any data | "See a sample city" in one click |
| Hackathon judges (one group of visitors, not the target user) | No signup, instant sample, clear primitive use, polish | Same path as any visitor: reaches a built city in ≤ 10 s |

**Design rule:** build for strangers at scale. No feature, copy or setting may assume a specific person, account, calendar app or time zone.

**Primary user story:** As a busy professional, I want to drop my calendar file and see my year as a city so that I can understand — and share — where my time went.

---

## 7. Goals and non-goals

**Goals**
- **G1 (Real):** a real `.ics` export becomes a real city. No made-up numbers outside the labelled sample.
- **G2 (Wow):** the city is beautiful at first sight — lighting, growth animation, December night.
- **G3 (Primitives):** AI Gateway and Database each do a core job (§15).
- **G4 (Easy):** works for non-coders, on phones, with keyboard and screen readers (list view).
- **G5 (Public):** safe to leave open to the whole internet — rate limits, size limits, abuse-resistant share links, a way to delete your shared city, and a plain privacy page.

**Non-goals (this build will not):**
- Connect to Google/Outlook accounts directly (file upload only).
- Store raw calendars, attendee lists or emails.
- Show people's names (no "neighbours" in v1 — privacy, see ROADMAP).
- Add user accounts or logins to Hourtown itself.

---

## 8. Product principles

1. **Fail closed, but stay useful.** If a part fails (AI, Database, Netlify), the city still renders with what is real, and the UI says what's missing.
2. **Real over mocked.** The sample city is the only made-up data, and it's labelled every time it's on screen.
3. **Every number from one source.** All numbers come from the city summary (§14). The UI, cards, list view and report read the same object.
4. **Privacy by design.** Parse the calendar in the browser. Send the AI only event titles (trimmed) — never times, attendees, locations or descriptions. Store only the summary.
5. **Beauty is a feature.** Polish is one third of the judging. Treat lighting, motion and the first 10 seconds as product requirements.

---

## 9. Core flow and user journeys

**End-to-end flow:**
1. Landing page: hero with a live sample city in the background, two buttons: **Build my city** and **See a sample city**.
2. **Build my city** → drop or pick a `.ics` or `.zip` file (Google Calendar exports a `.zip`). Short "How to export your calendar" help.
3. Browser parses the file, expands recurring events for 2026, and groups events into **series** (§11).
4. Browser sends unique series titles to `/api/classify` (AI Gateway) → each gets a category and a safe short label.
5. Browser builds the **city summary** (§14) and the city layout. The city builds month by month (Jan → Dec).
6. Browser sends the summary's aggregate numbers to `/api/report` → AI Gateway writes the Mayor's report.
7. Optional: **Connect Netlify** → sites and 2026 deploys are added as the Netlify district.
8. **Share my city** → summary saved in Netlify Database → link `/c/:slug`.

**Journey A — happy path:** upload → city rises → tap tallest tower → card shows the real hours → connect Netlify → teal district rises → share link copied.
**Journey B — failure path:** wrong file type → clear message; AI down → rule-based sorting with a visible "Sorted with simple rules" note; no WebGL → list view with the same numbers.
**Journey C — shared city:** a friend opens `/c/:slug` → read-only city with the owner's report → **Build your own** button.

---

## 10. Functional requirements

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| FR-UP-001 | P0 | Upload `.ics` by drag-drop or file picker. Max 15 MB. Parsed in the browser. | A valid `.ics` builds a city. A 16 MB file shows `file_too_large`. Network tab shows no raw file upload. |
| FR-UP-002 | P0 | Accept a `.zip` that contains one or more `.ics` files (Google export). Merge them. | The Google-style fixture zip with 2 calendars builds one city containing both calendars' events. |
| FR-UP-003 | P0 | "How to export" help for Google Calendar, Apple Calendar and Outlook, with links to each official help page. | Help opens from the upload screen. Links point to official help pages. |
| FR-CAL-001 | P0 | Expand recurring events (RRULE, RDATE, EXDATE, RECURRENCE-ID overrides) inside Jan 1 – Dec 31 of the selected year (default 2026, FR-YEAR-001), in the calendar's time zones. | Fixture tests in §20 pass with exact counts. |
| FR-CAL-002 | P0 | Group occurrences into series: same recurring UID, or same normalized title (lowercase, trimmed, emoji and digits stripped). | A weekly event with 52 occurrences = 1 series with 52 occurrences. |
| FR-CAL-003 | P0 | Count cancelled meetings: `STATUS:CANCELLED` occurrences and EXDATE-removed occurrences. | Fixture with 3 cancelled → `cancelled = 3` in the right months. |
| FR-CAL-004 | P0 | All-day and multi-day events are not counted as meeting hours. Multi-day all-day events are travel/holiday candidates. | A 5-day all-day event adds 5 travel days and 0 meeting hours. |
| FR-AI-001 | P0 | **Rules first:** simple rules sort obvious titles in the browser. Only unclear titles from the biggest series (max 80) go to `/api/classify`, which asks AI Gateway for compact answers: per series, a `category` (`meeting`, `focus`, `travel`, `personal`, `other`) and a short safe `label` with no people's names. | Response is validated against a strict schema. Invalid or late (> 20 s) → rule-based fallback, and the UI shows "Sorted with simple rules". |
| FR-AI-002 | P0 | `/api/report` writes the Mayor's report (≤ 90 words) from aggregate numbers only. Numbers are placeholders the app fills in (e.g. `{meetingHours}`), so the AI can never get a number wrong. | Report text contains no digits that didn't come from placeholders (test). AI failure → a short template report, labelled. |
| FR-CITY-001 | P0 | Layout is deterministic: the same summary always gives the same city. | Test: layout(summary) is identical across 3 runs. |
| FR-CITY-002 | P0 | 12 month districts. Meeting series → towers (height from that month's hours). Personal/other series → small houses (up to 4 per lot). Focus hours → parks with trees. Cancelled → ruins. Travel/holiday days → beach or airport. | Each object type renders for the sample city. Tower heights follow the hours. |
| FR-CITY-003 | P0 | Month slider + play button. Time-of-day lighting follows the month (as in the prototype). December = night, lit windows, light snow. On first load the city builds Jan → Dec. | Matches `docs/prototype.html` behaviour. |
| FR-CITY-004 | P0 | Tap or click a building → camera eases to it → card with the real numbers. | Card numbers equal the summary values (test on sample). |
| FR-CITY-005 | P0 | List view: the same data as a table. Shown automatically when WebGL is missing. Keyboard reachable. | Toggling City/List works. Forcing no-WebGL shows the list. |
| FR-CITY-006 | P0 | `prefers-reduced-motion`: the city appears already built, no camera easing, no snow motion. | Manual check with emulated reduced motion. |
| FR-CITY-007 | P0 | Headline insight: busiest meeting month, and the deploys shipped that month (if Netlify is connected). | Insight numbers equal summary values. |
| FR-NET-001 | P0 | **Connect Netlify** (read-only OAuth, implicit flow, token kept in memory only) → list the user's sites and 2026 production deploys. | Token never sent to Hourtown's server or saved. Reloading the page forgets it. |
| FR-NET-002 | P0 | Netlify district: one glowing teal building per site (top 6 by 2026 deploys). Floors grow with deploys up to the selected month. Small workers walk between sites; their count = deploys in the selected month. | District numbers equal the API data. With Netlify not connected, the district shows "Connect Netlify". |
| FR-SHARE-001 | P0 | **Share my city** saves the summary (never raw data) to Netlify Database and returns `/c/:slug`. | Row contains only the §14 summary fields. Link opens the same city. |
| FR-SHARE-002 | P0 | `/c/:slug` shows a read-only city with a **Build your own** button. | Opens in a private window with no setup. |
| FR-SAMPLE-001 | P0 | **See a sample city**: one click, no upload. A "Sample city — made-up data" label stays visible. | Reaches a built city in ≤ 10 s on desktop. |
| FR-YEAR-001 | P0 | Year picker. Default: 2026 (the review year). The picker lists only years that have events in the file. | A file with 2025 and 2026 events can build either year. |
| FR-TZ-001 | P0 | Works in any time zone and with all-day events from any calendar app. Month boundaries use the viewer's local time zone. | Fixtures with UTC, America/Los_Angeles and Africa/Lagos events give the expected month counts. |
| FR-SHARE-003 | P0 | Delete my shared city: a delete key is returned on save and kept in the browser (localStorage). A "Delete this city" button appears for the creator. | DELETE with the right key removes the row; a wrong key gets `forbidden`. |
| FR-SAFE-001 | P0 | Rate limits on `/api/*` functions, using Netlify's built-in function rate limiting (max 2 rules per project on Free, see §16): classify 10 per minute per IP, cities 5 per minute per IP; report is covered by the daily AI cap. Size limits on every function. | Exceeding the limit returns 429 with code `rate_limited`; the UI shows "Too many tries — wait a minute". |
| FR-SAFE-003 | P0 | Daily AI limit: a counter in Netlify Database (`ai_usage`) caps AI-sorted builds per day (config, default 150). Over the limit → rules only, labelled "Sorted with simple rules". | Counter test; at the cap, classify returns `sortedBy: "rules"` without calling AI. |
| FR-SAFE-002 | P0 | Shared city pages are unlisted: random slugs, `noindex` meta, no public gallery. | Slug ≥ 10 random chars; page has `<meta name="robots" content="noindex">`. |
| FR-PRIV-001 | P0 | Privacy page `/privacy` in plain words: what stays in the browser, what goes to AI, what is stored, how to delete. Linked from the upload panel and the footer. | Page exists; its statements match PRD §11 and the code. |
| FR-P1-001 | P1 | Visit a friend's city side by side: `/compare/:a/:b` (both shared slugs, read with the existing `GET /api/cities/:slug`). Entry: "Compare with another city" on a shared city and after sharing your own. | Two cities, same month slider; a bad link says so; page is `noindex`. |
| FR-P1-002 | P1 | Download a postcard PNG (1080×1350) of the city with its stats through the current month and its source label. | PNG city matches the on-screen city; tile numbers equal the title card's; the sample postcard carries "Sample city — made-up data". |
| FR-P1-004 | P1 | Year tour: "Tour the year" flies the camera to each month's tallest tower with a one-line caption of that month's real numbers, then ends on the Mayor's report. Any timeline or tap ends it. | 12 month stops + finale; captions read only the summary; empty months say "A quiet month on the calendar." |
| FR-P1-003 | P1 | Runs as trails: upload a GPX file and runs become paths around the island. | GPX fixture draws trails. |

---

## 11. Domain rules and invariants

- **INV-1 (privacy):** the raw `.ics`, event times, attendees, locations and descriptions never leave the browser. Only trimmed titles (≤ 80 chars, ≤ 80 unique) go to `/api/classify`.
- **INV-2 (storage):** Database rows contain only the summary schema (§14). The API rejects any extra fields (`invalid_summary`).
- **INV-3 (one source):** every number on screen is read from the summary object. No component recalculates a number on its own.
- **INV-4 (honest AI):** AI output is never trusted blindly: schema-validated, categories from the fixed list only, labels checked for length. Report numbers come only from placeholders.
- **INV-5 (determinism):** `layout(summary)` and the sample city are deterministic (seeded). The sample city totals are fixed in a test.
- **INV-6 (time):** all hours are computed from real start/end times in the event's time zone, rounded to 0.5 h only for display.

**City state machine:** `empty → parsing → sorting → building → ready → {shared}`. Any step can go to `error` with a code. `sorting` can fall back to `ready (rules)`.

**Error codes** (stable, each with `retryable` and `nextAction`):

| Code | When | Retryable | Next action |
|---|---|---|---|
| `file_too_large` | file > 15 MB | no | Export a single calendar |
| `not_a_calendar` | not `.ics` / no VCALENDAR / zip with no `.ics` | no | Show how-to-export help |
| `no_events_2026` | no events in 2026 | no | Try another calendar or see the sample |
| `ai_unavailable` | AI Gateway error or timeout | yes | Rule-based fallback used automatically |
| `invalid_summary` | save payload fails the schema | no | Bug — log and show "Couldn't save" |
| `save_failed` | Database error | yes | Retry button; city still viewable |
| `city_not_found` | unknown slug | no | Link to build your own |
| `netlify_auth_failed` | OAuth error / denied | yes | Retry connect |
| `forbidden` | wrong delete key | no | — |
| `rate_limited` | too many requests from one IP | yes | Wait a minute |
| `city_unavailable` | the Database can't be reached when opening or deleting a shared city | yes | Try again in a minute |
| `bad_request` | wrong method, body too large or invalid input to an `/api/*` function | no | Fix the request |

---

## 12. Non-functional requirements

- **Security:** no secrets in the browser (the OAuth client ID is public by design). Request size limits on all functions: classify ≤ 64 KB, report ≤ 16 KB, save ≤ 256 KB. Slugs are random (≥ 10 chars), not guessable.
- **Credits budget:** the Free plan has 300 credits a month for everything; each production deploy costs 15; AI costs 180 credits per $1. Target: a city build costs well under 1 credit. Use the cheapest capable model, rules first, compact outputs, the daily cap (FR-SAFE-003), and few production deploys (CLAUDE.md §13).
- **Cost:** at most 1 classify call and 1 report call per city build. Batch all titles in one request. Rate limits (FR-SAFE-001) cap spend from any one visitor.
- **Public scale:** no per-user server state except shared summaries. The app must keep working for thousands of visitors a day on Netlify's free credit-based plan limits; if credits run low, AI falls back to rules (labelled) instead of breaking.
- **Performance targets (label as targets until measured):** city of 3,000 events ready in ≤ 5 s on a mid laptop. 60 fps desktop, ≥ 30 fps on a mid phone. Use instanced meshes for repeated objects.
- **Accessibility and mobile:** works at 390 px. List view for screen readers. Keyboard: Tab through controls, slider with arrow keys. Text contrast AA. Reduced motion respected.
- **Setup:** clean clone → `npm install` → `npm run verify` passes in ≤ 5 min.

---

## 13. Architecture

```
Browser (Vite + React + React Three Fiber)
  ├─ core/calendar  (parse .ics/.zip, expand 2026, group series)   — pure, tested
  ├─ core/summary   (build summary from series + categories)        — pure, tested
  ├─ core/city      (deterministic layout from summary)             — pure, tested
  ├─ core/netlify   (sites + deploys → district data)               — pure, tested
  └─ city/          (3D scene, lighting, slider, cards, list view)
        │
        ▼  fetch
Netlify Functions (/api/*)
  ├─ classify  → AI Gateway
  ├─ report    → AI Gateway
  └─ cities    → Netlify Database (Postgres)
Browser → api.netlify.com (read-only, user's own OAuth token, never sent to our server)
```

- **Stack:** Vite + React (JavaScript, ES modules) + `three` + `@react-three/fiber` + `@react-three/drei`; Netlify Functions; Netlify Database; `ical.js` for calendar parsing; `fflate` for zip; Vitest; ESLint; Playwright for screenshots. No Tailwind — plain CSS.
- **Why not React + Express + MongoDB (the default):** the hackathon requires Netlify primitives as core features. Functions + Netlify Database replace Express + MongoDB (logged in §16).
- **Trust boundaries:** browser holds the raw calendar and the Netlify token. Functions hold no user secrets. Database holds summaries only.
- **Pure core, effects at the edges:** everything in `src/core/` runs in Node tests with no DOM, network or WebGL.

---

## 14. Data model and API contract

**City summary (schema version 1)** — the single source of all numbers:

```json
{
  "v": 1,
  "year": 2026,
  "sample": false,
  "sortedBy": "ai | rules",
  "months": [
    { "meetingHours": 0, "focusHours": 0, "cancelled": 0, "travelDays": 0,
      "series": [{ "id": "s1", "hours": 0 }] }
  ],
  "series": [{ "id": "s1", "label": "Weekly sync", "category": "meeting", "totalHours": 0 }],
  "netlify": { "sites": [{ "name": "my-site", "deploysByMonth": [0,0,0,0,0,0,0,0,0,0,0,0] }] } ,
  "report": "text with {placeholders} already filled",
  "reportBy": "ai | template",
  "createdAt": "ISO date"
}
```
`months` has exactly 12 items. `netlify` is `null` when not connected. Site names are the public Netlify site names the user chose; the user can hide the district before sharing.

**Table `ai_usage`:** `day` (date, pk) · `count` (int).

**Table `cities`:** `id` (uuid, pk) · `slug` (text, unique) · `summary` (jsonb) · `delete_key_hash` (text) · `created_at` (timestamptz).

**Endpoints:**

| Method | Path | Input | Output | Errors |
|---|---|---|---|---|
| POST | `/api/classify` | `{ titles: string[] }` (≤ 80, each ≤ 80 chars) | `{ items: [{ title, category, label }], sortedBy }` | `ai_unavailable` (falls back, still 200 with `sortedBy: "rules"`) |
| POST | `/api/report` | `{ stats }` (aggregates only) | `{ template, sortedBy }` | `ai_unavailable` (template fallback) |
| POST | `/api/cities` | `{ summary }` | `{ slug, deleteKey }` | `invalid_summary`, `save_failed` |
| GET | `/api/cities/:slug` | — | `{ summary }` | `city_not_found` |
| DELETE | `/api/cities/:slug` | header `x-delete-key` | `{ ok: true }` | `forbidden`, `city_not_found` |
| GET | `/api/health` | — | `{ ok, ai: bool, db: bool }` | — |

No extra endpoints beyond this table.

---

## 15. Sponsor integration and necessity

**Why Netlify:** this is a Netlify hackathon judged on use of the Week 2 primitives. Both are load-bearing.

| Netlify primitive | Job it does in the core path | File(s) |
|---|---|---|
| AI Gateway | Reads messy event titles ("1:1 w/ Sam", "🚀 launch prep", "dentist") and sorts them into city building types + safe labels. Without it, the city can't tell meetings from focus from travel. | `netlify/functions/classify.mjs` |
| AI Gateway | Writes each city's Mayor's report. | `netlify/functions/report.mjs` |
| Netlify Database | Stores city summaries, powers share links (`/c/:slug`) and friend visits. Without it, no sharing. | `netlify/functions/cities.mjs`, `db/` |
| Netlify API (bonus) | Builds the Netlify district from the user's own sites and deploys. | `src/core/netlify/` |

- **Evaluated and rejected:** Agent Runners / Netlify Server (Week 1 primitives — not needed).
- **Upstream contribution:** none planned.

---

## 16. Decisions log and Gate 0

**Gate 0 — riskiest premises (check in this order):**
1. **Calendar parsing (Phase 1):** `ical.js` expands real Google/Apple/Outlook exports (recurrences, overrides, time zones) correctly in the browser. *Fallback:* `rrule` + a custom parser for the failing cases.
2. **AI Gateway from a Function (Phase 3):** a deployed Netlify Function calls a model through AI Gateway with zero config. Needs one production deploy first. *Fallback:* none needed for the city to work (rule-based sorting), but the primitive must work for the entry.
3. **Netlify Database (Phase 4):** a deployed Function can create the table and read/write rows on the free credit-based plan. *Fallback:* none — required.
4. **Netlify OAuth from the browser (Phase 5):** implicit-flow token works and `api.netlify.com` allows browser (CORS) calls. *Fallback:* the user pastes a personal access token, kept in memory only, with a clear label.

**Result:**
1. Calendar parsing — **PASSED on hand-written fixtures, 2026-12-10.** `ical.js` 2.2.1 expands RRULE (COUNT, UNTIL, BYDAY), RDATE, EXDATE, RECURRENCE-ID overrides, STATUS:CANCELLED, VTIMEZONE (incl. a DST change) and TZIDs without VTIMEZONE, with exact counts (`tests/calendar-*.test.js`). One pitfall found: `new ICAL.Event(component)` relates *every* RECURRENCE-ID event in the calendar to each master unless exceptions are passed explicitly; we group by UID and pass `{ exceptions, strictExceptions: true }`. Still to confirm with a real export from the owner (M1).
2–4. Not checked yet.

**Resolved decisions — do not re-litigate:**

| Date | Decision | Reason / evidence |
|---|---|---|
| 2026-12-11 | Personal and other series become small houses (one per series per month, up to 4 on a lot; each month keeps a lot for them) | Owner's real check: a light calendar built a near-empty city. These series were already in the summary but never drawn, so houses add real data, not decoration. |
| 2026-12-11 | Static road markings, sidewalks and site podiums are allowed; anything that looks like activity (cars, people) still needs data | They are ground, not buildings or activity, so the core guarantee holds. Cars stay out (decision of 2026-12-10). |
| 2026-12-11 | Netlify towers start taller (base 3, +0.25 per deploy) with a glowing crown and antenna; meeting towers start at 2 | Owner's real check: a site with few deploys looked smaller than a house. Card still shows the exact deploy count. |
| 2026-12-10 | Name: Hourtown | Chosen by owner |
| 2026-12-10 | Real 3D (React Three Fiber) with a locked isometric orthographic camera; pan + zoom + tap only | Wow of 3D, ease of 2D; prototype approved (`docs/prototype.html`) |
| 2026-12-10 | Netlify Functions + Netlify Database instead of Express + MongoDB | Primitives must power core features |
| 2026-12-10 | Calendar parsed in the browser; only titles go to AI | Privacy (INV-1) |
| 2026-12-10 | No people/neighbours in v1 | Event titles contain names; privacy |
| 2026-12-10 | Report numbers via placeholders | AI can never misstate a number (INV-4) |
| 2026-12-10 | AI model: the cheapest capable model in AI Gateway's current list (prefer a Gemini Flash-Lite-class model; check Netlify's per-model price table) | Credits; one small call per build |
| 2026-12-10 | No API key: AI Gateway uses Netlify's provider keys; cost comes from Netlify credits | Owner has no provider key |
| 2026-12-10 | Work on `dev`; merge to `main` only at ~6 milestones | Each production deploy costs 15 of 300 monthly credits |
| 2026-12-10 | Branch deploys (`dev`) cost no credits | Evidence (Phase 0): Netlify "How credits work" docs — production deploys 15 credits each; "deploy previews, branch deploys … and failed deploys" are not metered by credits. https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/ |
| 2026-12-10 | `/api/health` reports `ai: true` only when `NETLIFY_AI_GATEWAY_KEY` and `NETLIFY_AI_GATEWAY_URL` are set (or the test mock is on); it also reports `aiMock` | Evidence (Phase 0): AI Gateway overview docs — these two vars are always injected into supported runtimes once the project has had a production deploy. `db` stays `false` until Phase 4 wires the Database. |
| 2026-12-10 | Shared helpers for functions live in `netlify/lib/`, not `netlify/functions/` | Every file in the functions directory becomes a function. |
| 2026-12-10 | Travel days: a multi-day all-day event counts as travel/holiday days unless it is sorted as `meeting` or `focus`; a single-day all-day event counts only if sorted as `travel` (so birthdays and public holidays are not trips). A timed event longer than 12 h is treated like a multi-day event. Unclear titles default to `meeting` (timed), `travel` (multi-day) or `other` (single day). | FR-CAL-004 says "candidates"; this keeps the fixture rule (5-day event = 5 travel days, 0 meeting hours) and avoids counting holiday calendars as travel. |
| 2026-12-10 | Time zones: VTIMEZONEs are registered first; a TZID with no VTIMEZONE is read with the browser's own IANA zone data; floating times use the viewer's zone. | Real exports (Outlook, hand-made) often skip VTIMEZONE. Fixture `no-vtimezone.ics` covers it. |
| 2026-12-10 | Expansion window: Jan 1 of review year − 5 to Dec 31 of review year + 1, max 20,000 occurrences per event. Years outside it are not offered in the picker. | Bounded iteration (CLAUDE.md §8) while still listing nearby years (FR-YEAR-001). |
| 2026-12-10 | Summary keeps the top 40 series by hours; month totals still count every event. Hours are stored to 2 decimals. | Keeps the saved summary small (≤ 256 KB) without changing any total. |
| 2026-12-10 | The year picker defaults to 2026; if the file has no 2026 events it defaults to the latest year in the file. Choosing an empty year gives `no_events_2026`. | FR-YEAR-001 + error table §11. |
| 2026-12-10 | Rendering: R3F with `flat` (no tone mapping) and default color management, light intensities × π | three r155+ dropped legacy lights; × π keeps the prototype's r128 lighting values (`src/city/look.js`) giving the same look. Checked by screenshot. |
| 2026-12-10 | ESLint `react-hooks/immutability` is off for `src/city/**` only | React Three Fiber updates three.js objects inside `useFrame` by design; the rule flags that pattern. All other React code keeps the rule. |
| 2026-12-10 | ~~Towers need ≥ 3 h of a meeting series in that month~~ **Changed 2026-12-11:** every meeting series with hours in a month gets a tower (biggest first) until the district's 9 slots are full | Owner's real calendar (0.5 h of meetings) built a city with no towers, which read as broken. Slot limit alone keeps busy months readable; sample city unchanged. |
| 2026-12-11 | Report hours use the same 0.5 h rounding as the cards | Real-data check: report said "1 hours"/"0 hours" while cards said 0.5 h (one-source rule, INV-3). |
| 2026-12-10 | Upload builds the default year straight away; the year picker sits on the city page when the file has more than one year | Ongoing recurring meetings always reach next year, so asking first would show a picker for almost every real file. FR-YEAR-001 still met. |
| 2026-12-10 | Year playback: 0.5 s start + 0.8 s per month (≈ 9.3 s to December) | FR-SAMPLE-001: built city in ≤ 10 s. |
| 2026-12-10 | No cars on the roads | Decoration not backed by data; every object in the city must come from real data (core guarantee). |
| 2026-12-10 | AI model: `claude-haiku-5-5` via the Anthropic SDK zero-config client, effort `low`, structured JSON output, 20 s timeout, no retries | Evidence (Phase 3): AI Gateway overview model/price table — claude-haiku-5-5 $0.10 / $0.50 per 1M tokens in/out; gpt-4o-mini $0.15 / $0.60; gemini-3.1-flash-lite $0.25 / $1.50. Cheapest capable model wins (replaces the "prefer Gemini Flash-Lite" row). Closes open question 1. |
| 2026-12-10 | Rate limits: `config.rateLimit` in the function (`windowLimit`, `windowSize` seconds, `aggregateBy: ["ip","domain"]`). `/api/classify` 10 per 60 s now; `/api/cities` 5 per 60 s in Phase 4. `/api/report` has no rule: it is limited by the daily AI cap (FR-SAFE-003) and only runs after a classify call. | Evidence (Phase 3): Netlify rate-limiting docs — code-based rules are capped at 2 per project on the Free plan, so 3 functions cannot each have one. Netlify's own 429 body is not ours; the browser maps any 429 to `rate_limited`. Corrects FR-SAFE-001. Closes open question 3. |
| 2026-12-10 | `/api/classify` also gets the biggest *clear* titles (after the unclear ones, still max 80) so AI can give them name-free labels; rule categories stay for titles the rules are sure about | Rule labels can still hold people's names ("1:1 with Sam"); the AI label hides them. Rules stay the source of truth for sure categories. |
| 2026-12-10 | Summary gets `reportBy: "ai" \| "template"` so the UI can show "Short report (AI unavailable)" | FR-AI-002 needs the fallback labelled; the summary is the one source for the UI. |
| 2026-12-10 | New error code `bad_request` for wrong method, too-large body or invalid input to `/api/*` | Every failure needs a stable code (CLAUDE.md §6). |
| 2026-12-10 | Database: `@netlify/database` 2.0.4, `getDatabase().sql` tagged templates; SQL migrations in `netlify/database/migrations/` (`0001_create_cities.sql`, `0002_create_ai_usage.sql`). `/api/health` reports `db: true` when `NETLIFY_DB_URL` is set and does **not** query the database | Evidence (Phase 4): Netlify Database API, Migrations and Tooling docs. Billing docs: compute costs 10 credits per compute-unit hour; Free plan databases run at 1 unit and sleep after 5 idle minutes, so each wake costs about 0.8 credits (cap 48 units a month). A health ping would wake it for nothing. |
| 2026-12-10 | `/api/cities` rate limit is 10 per 60 s per IP (not 5) | One function serves save, open and delete, and Netlify rate rules match by path, not method. 10 lets a viewer open and a creator delete without hitting save's limit early. |
| 2026-12-10 | Daily AI cap: table `ai_usage(day, kind, count)`, 150 classify + 150 report calls a day (UTC). If the counter can't be read, AI is skipped (rules + template, labelled) | FR-SAFE-003; fail closed means no unbounded spend when the Database is down. |
| 2026-12-10 | Shared slugs: 12 random characters from a 57-character alphabet without look-alikes (0/O, 1/l/I). Delete keys: 24 random bytes, stored only as a SHA-256 hash, checked in constant time | FR-SAFE-002 (≥ 10 random chars), FR-SHARE-003. |
| 2026-12-10 | The sample city can't be shared (`sample: true` is rejected), and every summary is checked against the exact §14 shape (no extra keys at any level, size and type limits) in `src/core/summary/validate.js`, shared by browser and server | INV-2. |
| 2026-12-10 | New error code `city_unavailable` (Database down when opening or deleting a city) | `city_not_found` isn't retryable; a Database outage is. |
| 2026-12-10 | Phase 4 watch-out: Netlify Database migrations run "on every production deploy and deploy preview" | Evidence (Phase 0): Netlify Database overview docs. **Update (Phase 4 evidence):** the `dev` branch deploy also got `NETLIFY_DB_URL` and the migrations; save/open/delete worked there on 2026-12-10, so Database checks can run on `dev` first. |
| 2026-12-10 | Netlify sign-in opens in a popup (implicit flow, `response_type=token`, random `state` checked); `/oauth/callback` posts the token to the opener (same origin only) and closes. A pasted personal access token is always offered too. Both stay in memory only | A full-page redirect would lose the in-tab calendar (it's never stored). The token box also covers blocked popups and sites without the OAuth app. |
| 2026-12-10 | `api.netlify.com` allows browser calls | Evidence (Phase 5): preflight from `Origin: https://hourtown.netlify.app` returned `access-control-allow-origin: *`, `allow-headers: authorization` and exposes `Link`. Gate 0.4 CORS half passed; OAuth half waits for M2. |
| 2026-12-10 | District data: sites from `GET /sites?filter=all` (≤ 5 pages); only sites published or updated since Jan 1 of the city's year, at most 30; deploys from `GET /sites/{id}/deploys` (100 a page, stop once a page reaches last year, ≤ 20 pages); count `context: production` + `state: ready` by `published_at` month in the viewer's time zone; keep the top 6 sites with deploys | Netlify's API spec lists only `page`/`per_page` for deploys, so filtering is client-side. Caps keep a busy account well under the 500 requests/minute API limit. |
| 2026-12-11 | Phase 7 = year tour + postcard + compare (owner picked these; GPX dropped). Tour is a new P1 (FR-P1-004) | Owner asked in the project thread. The tour sells the idea in a short demo and reuses the timeline. |
| 2026-12-11 | Postcard is drawn in the browser (canvas 2D over a one-off 1080×960 render of the city from the home view), no server call | No new endpoint (§14); the summary is the only number source. |
| 2026-12-11 | Compare reads both cities with the existing `GET /api/cities/:slug`; slug checks move to `src/core/share/slug.js`, shared by browser and server | No new endpoint; one slug rule. |
| 2026-12-10 | Logo: an isometric toy-town tower with lit windows and a teal Netlify block on a grass tile, night-sky background, prototype palette. `public/logo.svg` (also the favicon), PNGs made by `npm run icons` | Owner asked for a logo and favicon. |

---

## 17. Real vs mocked

| Part | Real or mocked | How the UI shows it |
|---|---|---|
| Your city (from your `.ics`) | Real | No banner |
| Sample city | Made-up data (seeded) | "Sample city — made-up data" label, always visible |
| AI sorting | Real (AI Gateway) | If fallback: "Sorted with simple rules" |
| Mayor's report | Real (AI Gateway) | If fallback: "Short report (AI unavailable)" |
| Netlify district | Real (user's own Netlify data) | "Not connected" state if absent |
| Shared cities | Real (Netlify Database) | — |
| Year tour, postcard, compare | Real (read from the summary) | Sample postcard carries the sample label; compare shows each city's sort label |
| Tests / local dev AI | Mocked (`HOURTOWN_AI_MOCK=1`) | Never enabled in production; `/api/health` reports it |

---

## 18. Failure lab (judge-visible robustness)

Each case must be handled live with a clear message:

| # | Case | Expected |
|---|---|---|
| 1 | Upload a `.png` | `not_a_calendar` + how-to-export help |
| 2 | Calendar with no 2026 events | `no_events_2026` + "See a sample city" |
| 3 | AI Gateway down / timeout | City still builds; "Sorted with simple rules" |
| 4 | Database down | City still viewable; Share shows `save_failed` + Retry |
| 5 | Browser without WebGL | List view with the same numbers |
| 6 | Unknown share link | `city_not_found` + Build your own |

---

## 19. Seeded scenario and success measures

**Sample city:** generated once from a fixed seed into `src/data/sample-city.json` (same shape as §14, `"sample": true`). A test locks its totals (meeting hours, focus hours, cancelled, deploys). If the test changes, something broke.

| Measure | Target |
|---|---|
| Landing → built sample city | ≤ 10 s |
| Real `.ics` (3,000 events) → city ready | ≤ 5 s (target) |
| Failure lab cases handled | 6 of 6 |
| Fresh-clone verify | ≤ 5 min |

---

## 20. Test plan

- **Calendar fixtures (`tests/fixtures/`):** hand-written `.ics` files covering: weekly RRULE with COUNT and UNTIL; daily standup on weekdays; EXDATE; RECURRENCE-ID override (moved meeting); STATUS:CANCELLED; all-day single and multi-day; events crossing time zones (VTIMEZONE + UTC); events in 2025 and 2027 (must be excluded); a Google-style zip with two calendars. Each fixture has exact expected counts and hours.
- **Core unit tests:** series grouping, summary building, layout determinism, netlify district mapping, report placeholder filling (no stray digits), AI response validation (bad JSON, unknown category, long label → rejected → rules).
- **Function tests:** classify/report with the AI mocked; cities save rejects extra fields (INV-2); size limits.
- **UI checks:** Playwright screenshots of landing, sample city (Jan and Dec), card open, list view, at 1280×800 and 390×844. Headless WebGL needs `--use-gl=swiftshader --enable-webgl --ignore-gpu-blocklist`.
- Test counts are reported only after they pass, and must match README.

---

## 21. Product surfaces — 5 screens, no sprawl

1. **Landing `/`** — hero over a slowly turning sample city; **Build my city** and **See a sample city**; one line on privacy.
2. **Upload** (panel on `/`) — drop zone, how-to-export help, progress steps (Reading → Sorting → Building).
3. **City `/city`, `/sample`, `/c/:slug`, `/compare/:a/:b`** — the 3D city (look = `docs/prototype.html`): title card with stats + insight + report, City/List toggle, month timeline, building card, Tour the year, Postcard PNG, Connect Netlify, Share, Compare (two cities, one timeline).
4. **Privacy `/privacy`** — plain-words privacy page (FR-PRIV-001).
5. **Not found / error** states inside the same layout.

---

## 22. Launch clip (optional, for X)

Not required by the submission form. If time allows, record a 30–45 s screen clip: sample city builds Jan → Dec → Tour the year (month captions → Mayor's report) → postcard. Record the moment Phase 2 works.

---

## 23. Judge experience

- **First 10 s:** landing shows the city; one click on **See a sample city** → it builds Jan → Dec.
- **First 60 s:** tap a tower, press **Tour the year** (ends on the Mayor's report), download a postcard, open the list view.
- **First 5 min:** upload their own calendar, connect their own Netlify, share their city, compare it with another.

**60-second judge path (goes in README):**
1. Open the live site → **See a sample city**.
2. Watch the year build, then tap the tallest tower.
3. Press **Tour the year**, then **Postcard PNG**.
4. Press **Build my city** and drop your own calendar export.

---

## 24. Rubric → evidence

Judging: creativity, use of the Netlify primitive, polish — equal weight.

| Criterion | Evidence |
|---|---|
| Creativity | A year as an explorable city; time vs shipping side by side; December night; guided year tour; compare two cities |
| Use of the primitive | §15 table; AI sorting visible ("Sorted by AI"); Mayor's report; share links from Database |
| Polish | Lighting by month, build animation, camera easing, year tour, postcard, mobile, list view, failure lab (§18) |

---

## 25. Positioning and judge Q&A

**Positioning statement:**
> Year-in-review tools turn your calendar into stat cards. Hourtown turns it into a place: a city where meetings are towers, focus time is parks, and the sites you shipped glow in a Netlify district.

**Prepared answers:**
- *How is this different from calendar wraps?* They show numbers; Hourtown builds an explorable world from them and puts time next to shipping.
- *What's real?* Everything except the labelled sample city (§17).
- *What do you store?* Only the summary (§14). Never the calendar.
- *Why AI Gateway?* Event titles are messy; the AI sorts them into building types and writes the report, through one Netlify-managed gateway with no keys.
- *What didn't you finish?* Honest answer + ROADMAP.

---

## 26. Scope control

**P0 — must ship:** FR-UP-*, FR-CAL-*, FR-AI-*, FR-CITY-*, FR-NET-*, FR-SHARE-001/002/003, FR-SAMPLE-001, FR-YEAR-001, FR-TZ-001, FR-SAFE-*, FR-PRIV-001, failure lab §18.
**P1 — only after P0 is deployed and working live:** FR-P1-004 (year tour), FR-P1-002 (postcard), FR-P1-001 (compare), FR-P1-003 (GPX trails), launch clip.
**Never in this build (→ ROADMAP.md):** neighbours/people, direct Google/Outlook connect, accounts, team cities.

---

## 27. Build order and phases

The agent builds phases in order and continues to the next phase automatically when the current one meets its acceptance criteria (see CLAUDE.md §10). Each phase ends with commit + push.

### Phase 0 — Foundation
- **Goal:** project skeleton that builds, tests and deploys.
- **Scope:** Vite + React app; ESLint; Vitest; `npm run verify`; `netlify.toml` (build command, publish dir, functions dir, `/api/*` paths, SPA redirect); `netlify/functions/health.mjs`; plain CSS tokens from the prototype; copy of the prototype's lighting values into `src/city/look.js`.
- **Acceptance:** `npm run verify` passes; `/api/health` function exists; app shows a placeholder landing.
- **Tests:** a smoke test for health handler.
- **Manual step (stop after push):** owner connects the repo to Netlify (guide in CLAUDE.md §11, M1).

### Phase 1 — Calendar core (Gate 0, premise 1)
- **Goal:** `.ics` / `.zip` → series → summary (without AI), all in `src/core/`.
- **Scope:** fixtures (§20, including mixed time zones), parser, recurrence expansion, grouping, year detection (FR-YEAR-001), rule-based classifier, summary builder, sample-city generator + `src/data/sample-city.json`.
- **Acceptance:** all fixture tests pass with exact counts; FR-TZ-001 fixtures pass; sample totals locked in a test.
- **Tests:** §20 calendar + core tests.

### Phase 2 — The city (the wow)
- **Goal:** the sample city renders and behaves like `docs/prototype.html`, built in React Three Fiber.
- **Scope:** `src/core/city/layout.js`; scene with instanced towers/trees/ruins; island, water, labels; month slider + play; month lighting; December night + snow; build animation; tap → camera ease → card; list view; WebGL fallback; reduced motion; landing + `/sample` route; upload panel wired to Phase 1 (rules only for now).
- **Acceptance:** FR-CITY-001…007 and FR-SAMPLE-001 pass; screenshots at 1280 and 390 look right and match the prototype's look; a fixture `.ics` uploaded in the UI builds a city.
- **Tests:** layout determinism; card-numbers-equal-summary test; Playwright screenshots.
- **Record:** launch clip moment (optional).

### Phase 3 — AI Gateway (Gate 0, premise 2)
- **Goal:** real AI sorting and Mayor's report.
- **Scope:** `classify.mjs`, `report.mjs` (provider SDK zero-config through AI Gateway), schema validation, timeouts, fallbacks, rate limits (FR-SAFE-001), UI notes ("Sorted by AI" / "Sorted with simple rules").
- **Acceptance:** FR-AI-001/002; with `HOURTOWN_AI_MOCK=1` tests pass; on the **deployed** site, a real upload shows "Sorted by AI" and a report.
- **Tests:** validation + placeholder tests; mocked function tests.
- **Review:** Checkpoint A (self-review pass, CLAUDE.md §12).

### Phase 4 — Database + sharing (Gate 0, premise 3)
- **Goal:** Share my city.
- **Scope:** `@netlify/database` setup + migrations for `cities` and `ai_usage`; daily AI cap (FR-SAFE-003); `cities.mjs` (POST, GET, DELETE); share button + copy link; delete-my-city; `/c/:slug` read-only view with `noindex`; rate limits; INV-2 enforcement; `/privacy` page.
- **Acceptance:** FR-SHARE-001/002/003, FR-SAFE-001/002/003, FR-PRIV-001 on the deployed site; extra fields rejected.
- **Tests:** schema rejection; slug format; handler tests with a DB stub.
- **Review:** Checkpoint B.

### Phase 5 — Netlify district (Gate 0, premise 4)
- **Goal:** your shipping year as a glowing district.
- **Scope:** OAuth implicit flow (client ID from `VITE_NETLIFY_CLIENT_ID`), `/oauth/callback` handling, fetch sites + 2026 deploys (paginate), `src/core/netlify/`, district rendering (teal glow, floors, workers), headline insight with deploys, hide-district-before-sharing toggle. Fallback: personal access token input if OAuth/CORS fails (logged in §16).
- **Manual step (stop at start of phase):** owner creates the Netlify OAuth app (CLAUDE.md §11, M2).
- **Acceptance:** FR-NET-001/002 on the deployed site, tested with the owner's account; the OAuth app accepts any Netlify user (not limited to the owner).
- **Tests:** mapping tests with recorded API fixtures (names anonymized).

### Phase 6 — Polish, failure lab, submission pack
- **Goal:** submission-quality.
- **Scope:** failure lab §18 end to end; landing polish; performance pass (instancing, pixel ratio cap, shadow map size on phones); accessibility pass; README, REAL_VS_MOCKED, PROJECT_STATE final; `SUBMISSION.md` with every form field filled (§31).
- **Acceptance:** PRD §30 checklist all ticked except the owner's manual submit.
- **Review:** Checkpoint C.
- **Manual step (stop):** owner submits the form (CLAUDE.md §11, M3).

### Phase 7 — P1 extras (only if before the internal cutoff)
Order (owner's pick, 2026-12-11): year tour → postcard PNG → compare cities. GPX trails not planned. Stop extras at the internal cutoff.

---

## 28. Deadline plan (WAT)

| Day | Work | End-of-day gate |
|---|---|---|
| Thu Dec 10 (eve) – Fri Dec 11 | Phase 0, M1, Phase 1, start Phase 2 | Fixtures pass; repo deploys on Netlify |
| Sat Dec 12 | Phase 2 finish, Phase 3 | Sample city looks like the prototype; AI sorting live |
| Sun Dec 13 | Phase 4, M2, Phase 5 | Share links + Netlify district live |
| Mon Dec 14 | Phase 6, M3 by 11:00 PM WAT, Phase 7 only if time | Submitted |

- **After the internal cutoff:** fixes only (broken links, README errors, secrets).
- **After the official deadline (Dec 15, 08:59 WAT):** **no new production deploys until winners are announced on Dec 18.** Do not push to the production branch.

---

## 29. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Real `.ics` exports break recurrence expansion | Critical | Phase 1 fixtures first; owner tests with their real export at M1 |
| AI Gateway only works after a production deploy | High | Deploy in Phase 0; mock in tests |
| Netlify OAuth/CORS doesn't work from the browser | Medium | Personal-token fallback (in memory) |
| 3D too slow on phones | High | Instancing, pixel ratio ≤ 2, smaller shadows on phones, list view |
| Scope creep (extras before polish) | High | P1 only in Phase 7 |
| Running out of the 300 monthly credits (site paused) | Critical | `dev` branch + milestone merges; rules first; cheap model; daily AI cap; owner may move to Personal plan at launch |
| Deploy after the deadline | Critical | Freeze rule in §28 and CLAUDE.md §14 |

---

## 30. Definition of finished

- [x] A stranger can open the live site and reach a built sample city in one click.
- [x] A stranger with their own calendar (any app, any time zone) can build, share and delete their city with no account.
- [x] Rate limits, size limits and noindex are live; `/privacy` matches the code.
- [x] A real calendar export builds a real city; AI sorting and the report work live.
- [x] Share link works in a private window.
- [x] Netlify district works with a real account.
- [x] All 6 failure lab cases handled live (1, 2, 5, 6 triggered on the live site 2026-12-11; 3 and 4 need a real outage, so they are covered by tests and the labelled fallbacks).
- [x] Every invariant in §11 has a passing test.
- [x] Clean clone → install → verify passes.
- [x] 390 px and keyboard checks pass; reduced motion respected.
- [x] §17, REAL_VS_MOCKED.md, UI labels and README agree.
- [x] PROJECT_STATE.md is current; `SUBMISSION.md` filled.

---

## 31. Submission fields

| Field | Answer / source |
|---|---|
| Name, email | Owner fills in |
| App name | Hourtown |
| Description | README intro (≤ 100 words) |
| Live site URL | https://hourtown.netlify.app |
| Netlify team | Owner's team name |
| Theme | Year in review |
| Primitive used | AI Gateway + Database |
| How it uses the primitive | "AI Gateway sorts raw calendar events into meetings, focus, travel and personal time, and writes each city's year-end report. Netlify Database stores every city's summary (never the raw calendar) to power share links." |
| Code link (optional) | GitHub repo |

---

## 32. Future story

- **Roadmap:** live "year so far" city that updates through 2027; team cities; direct calendar connect.
- **Why others will need this:** every December, everyone wants to see their year — and teams want to see where meeting time went.

---

## 33. Open questions

| # | Question | Owner | Decide by |
|---|---|---|---|
| 1 | ~~Exact AI Gateway model ID to use~~ — closed: `claude-haiku-5-5` (§16) | Agent (from docs) | Phase 3 |
| 3 | ~~Exact Netlify rate-limit config syntax for Functions~~ — closed (§16) | Agent (from docs) | Phase 3 |
| 2 | Does the Netlify API return full 2026 deploy history for busy sites? | Agent (evidence) | Phase 5 |
