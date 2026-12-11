# PROJECT_STATE — Hourtown

> Where the project actually stands right now. A progress log, not requirements (those live in `PRD.md`).
> Update at the end of every phase. Only write what was verified — never what "should" work.
> If this file and the repo disagree, the repo wins. Fix this file.

**Last updated:** 2026-12-10 · **By:** Claude (Phase 0) · **Commit:** see build log

---

## 1. Right now

- **Active phase:** M3 — owner submits
- **Status:** Phases 0–6 done; Phase 6 merged to `main` (`3e49aa7`); failure lab checked live
- **Next step:** owner submits with `SUBMISSION.md`. Phase 7 extras (year tour, postcard PNG, compare) are live (merged `e5a58c0`, 8th production deploy). Internal cutoff Dec 14 11:00 PM WAT
- **Blocked by:** owner — M3 (submit the form)

## 2. Phase tracker

| Phase (PRD §27) | Status | Verified on | Commit | Review checkpoint |
|---|---|---|---|---|
| 0 — Foundation | Done | 2026-12-10 | `3d20cc8` | — |
| M1 — Owner connects repo to Netlify | Done | 2026-12-10 | — | — |
| 1 — Calendar core (Gate 0.1) | Done (fixtures + owner's real export) | 2026-12-10 | `a755206` | — |
| 2 — The city | Done | 2026-12-10 | `356bd0d` | — |
| 3 — AI Gateway (Gate 0.2) | Done | 2026-12-10 | `dfd243f`, `6bf6c37` | A done |
| 4 — Database + sharing (Gate 0.3) | Done | 2026-12-10 | `e60f90c` | B done |
| M2 — Owner creates Netlify OAuth app | Done | 2026-12-11 | | — |
| 5 — Netlify district (Gate 0.4) | Done | 2026-12-11 | `8d74528` | — |
| 6 — Polish + submission pack | Done | 2026-12-11 | `1eed833` | C done |
| M3 — Owner submits | Asked 2026-12-11 | | | — |
| 7 — P1 extras (tour, postcard, compare) | Done, merged to `main` (`e5a58c0`), live checked | 2026-12-11 | `d3fc9ca` | — |

Never mark a phase Done until its PRD acceptance criteria pass and it is pushed.

## 3. Last verification

| Check | Command | Result | Date |
|---|---|---|---|
| Full gate | `npm run verify` | Pass (exit 0) | 2026-12-11 |
| Tests | `npm test` | 123 passed, 20 files | 2026-12-11 |
| Screenshots (Phase 7) | `npm run shots` | 20 shots × 2 sizes incl. tour, tour finale, postcard (+ the PNG file), compare, compare form; checked by eye | 2026-12-11 |
| Live Phase 7 | Playwright on https://hourtown.netlify.app/sample | Tour captions shown, postcard downloaded (`hourtown-2026.png`), no page errors; `/compare/*` sends `X-Robots-Tag: noindex`; health `ai:true db:true` | 2026-12-11 |
| Lint | `npm run lint` | 0 errors, 0 warnings | 2026-12-10 |
| Build | `npm run build` | Pass (Vite 8.4.2) | 2026-12-10 |
| Screenshots 1280 + 390 | `npm run shots` | 10 shots × 2 sizes (landing, sample Dec after build, Jan, card, list, no-WebGL, upload, fixture upload, multi-year upload, wrong file), checked by eye | 2026-12-10 |
| Sample city totals (PRD §19) | `tests/sample-city.test.js` | Locked: 387 h meetings, 388 h focus, 38 cancelled, 16 travel days, 147 deploys | 2026-12-10 |
| Live health | `curl https://hourtown.netlify.app/api/health` | `{"ok":true,"ai":true,"aiMock":false,"db":false}` | 2026-12-10 |
| Live AI sorting | `curl -X POST …/api/classify` with 4 titles (dev deploy) | `sortedBy:"ai"`, labels without names ("1:1 with Sam" → "1:1 check-in") | 2026-12-10 |
| Live AI report | `curl -X POST …/api/report` (production) | 3 of 4 AI templates passed validation; 1 failed and fell back to the labelled template | 2026-12-10 |
| Live sharing (dev deploy) | `curl` POST/GET/DELETE `/api/cities` | Save → 12-char slug + key; open returns the summary; extra fields → `invalid_summary`; wrong key → `forbidden`; right key → `{ok:true}`, then `city_not_found`; `/c/*` sends `X-Robots-Tag: noindex` | 2026-12-10 |
| Clean clone | `git clone` → `npm ci` → `npm run verify` | Pass, 109 tests | 2026-12-11 |
| First load | `npm run build` | Main JS 358 KB (113 KB gzip); 3D code loads separately (934 KB) | 2026-12-11 |
| Keyboard + 390 px | Playwright tab walk on `/` and `/sample` | Every control named and reachable; slider moves with arrow keys | 2026-12-11 |
| Failure lab (live) | Playwright on https://hourtown.netlify.app | .png → not a calendar + help; empty calendar → no events + sample; `?nogl` → table; unknown link → not found + Build your own; share → private window opens read-only with noindex; delete → gone | 2026-12-11 |
| Live rate limit | 70 bad requests to `/api/classify` in ~40 s (production) | 429 after ~10 per minute per IP; not seen on the `dev` branch deploy | 2026-12-10 |

Test counts here are the only ones quoted in README and the submission.

## 4. What works (verified)

- Vite 8 + React 19 app with a placeholder landing (buttons disabled until Phase 2), prototype tokens in `src/styles/tokens.css`.
- Prototype lighting and palette values copied into `src/city/look.js` (tested: 12 values per track, December = night).
- `/api/health` Netlify Function (modern format) in `netlify/functions/health.mjs`; tested through its handler. Not yet checked live (needs M1).
- `netlify.toml`: build `npm run build`, publish `dist`, functions `netlify/functions`, Node 22, SPA redirect.
- `npm run shots` → Playwright (pinned 1.63.0) screenshots in `shots/` (PNG files are git-ignored).
- Look prototype at `docs/prototype.html` (reference only).
- Calendar core in `src/core/` (pure, Node-tested): `.ics` / `.zip` reading with size and type errors, recurrence expansion in the viewer's time zone, year detection, series grouping, rule-based sorting, summary builder (PRD §14 shape), year totals, report placeholder filling.
- 3D city (React Three Fiber, `src/city/`): instanced towers, parks, ruins, beaches and Netlify sites from `layoutCity(summary)`; month slider + play; lighting by month; December night with lit windows and snow; build animation Jan → Dec; tap → camera eases → card; marker; Netlify workers; pan / zoom / pinch.
- City page overlays (`src/ui/`): title card with stats through the month, insight, report, sample/rules tag; timeline; building card; List view (auto when no WebGL; `?nogl` forces it); reduced motion shows the built city.
- Landing with the sample city at night behind the hero; upload panel (drop or pick `.ics`/`.zip`, steps, errors, how-to-export help with official links); year picker on the city page.
- City polish: houses for personal/other plans, tall Netlify towers with crowns and antennas, sidewalks and road markings.
- Phase 7: **Tour the year** (`src/core/tour/stops.js`, `src/ui/useTour.js`), **Postcard PNG** (`src/core/postcard/facts.js`, `src/ui/postcard/`, `src/city/snapshot.js`), **Compare** `/compare/:a/:b` (`src/pages/ComparePage.jsx`, `src/ui/CompareForm.jsx`, slug rules in `src/core/share/slug.js`).
- Sample city: `src/data/sample-city.json` generated by `node scripts/make-sample.mjs` from seed 11; totals locked by a test.

## 5. Real vs mocked right now

See `REAL_VS_MOCKED.md`. Short version: everything is real except the labelled sample city and the AI mock used in tests.

## 6. Live proof

| Item | Value |
|---|---|
| Live URL | https://hourtown.netlify.app |
| Sample city | https://hourtown.netlify.app/sample |
| Example shared city | [ ] |
| AI Gateway model in use | `claude-haiku-5-5` (effort low) |
| Database | Netlify Database (`cities`, `ai_usage`); `/api/health` `db: true` |

## 7. Gate 0 results (PRD §16)

| Premise | Result | Evidence | Date |
|---|---|---|---|
| 1. Calendar parsing | Passed on fixtures | `tests/calendar-*.test.js`; real export still to try | 2026-12-10 |
| 2. AI Gateway from a Function | Passed | Live `/api/classify` and `/api/report` return `sortedBy:"ai"` with zero config | 2026-12-10 |
| 3. Netlify Database | Passed | Save/open/delete through a deployed Function on the `dev` deploy | 2026-12-10 |
| 4. Netlify OAuth + CORS | Passed | Owner signed in on the live site; district showed 5 real deploys | 2026-12-11 |

## 8. Known issues and limitations

- Free-plan Database compute is about 0.8 credits per wake (sleeps after 5 idle minutes); each city build wakes it for the daily AI cap.
- If the Database is down, AI is skipped (rules + template, labelled) and sharing shows "Couldn't save right now".
- Rate limit on `/api/classify` only (Free plan allows 2 rules; the 2nd goes to `/api/cities` in Phase 4). `/api/report` relies on the daily AI cap (Phase 4, FR-SAFE-003).
- Code rate limits were not enforced on the `dev` branch deploy in testing; they are on production.
- When AI is unavailable, labels fall back to event titles, which can contain people's names. The share step (Phase 4) must handle this before a summary is saved.
- The AI report sometimes fails validation (too long or a stray month); it then falls back to the labelled template.
- Unshared cities live only in the tab (reload loses them).
- `npm run shots` needs Chromium; in this cloud container it is pre-installed. On another machine run `npx playwright install chromium` once.

## 9. Handoff notes

- **Read first:** `CLAUDE.md`, the PRD sections for the active phase, then this file.
- **Branch:** `dev` (daily work), `main` (production, milestone merges only) · **Uncommitted work:** no
- **Env vars needed:** `VITE_NETLIFY_CLIENT_ID` (Phase 5, public), `HOURTOWN_AI_MOCK` (tests/local only)
- **Watch out for:** AI Gateway needs one production deploy first; never push to `main` after Dec 15, 08:59 WAT.

## 10. Build log

Newest first. One line per phase or meaningful change.

- **2026-12-11** — Phase 7 extras on `dev`: "Tour the year" flythrough (12 month stops at the tallest tower, captions from the summary, ends on the Mayor's report), "Postcard PNG" (1080×1350 with stats and source label), `/compare/:a/:b` with one shared timeline and a paste-a-link form. `npm run verify` passes (123 tests, 20 files); new shots `tour`, `tour-finale`, `postcard` (+ `postcard-file-*`), `compare`, `compare-form` checked at 1280 and 390.

- **2026-12-11** — City polish on a branch (not merged): houses for personal/other plans so light calendars look lived-in, taller Netlify towers with crowns, podiums and antennas, rooftop caps on towers, sidewalks and road markings. `npm run verify` passes (116 tests, 19 files). New shot `uploaded-light` from `tests/fixtures/light.ics`; `SHOTS_ONLY=a,b npm run shots` runs a subset.

- **2026-12-11** — Phase 6 done: 3D code split out (first load 1.29 MB → 358 KB), district label for shared cities, keyboard focus on selects, README/REAL_VS_MOCKED final, `SUBMISSION.md`. Clean-clone verify passes; failure lab checked live. Merged to `main` (`3e49aa7`).

- **2026-12-11** — Phase 5 live (`b7fe689`): owner's OAuth sign-in worked (5 deploys). Real-calendar check found two issues, fixed on `dev` (`43c213d`): sparse calendars built no towers (3 h rule removed), report hours rounded differently from cards.

- **2026-12-10** — Phase 5 built on `dev`: popup OAuth + token fallback (memory only), deploy counting, district, include-in-share toggle, privacy text. 109 tests pass. Waiting on M2 for the live check.

- **2026-12-10** — Phase 4 done: `/api/cities` (save/open/delete) on Netlify Database, strict summary validation (INV-2), daily AI cap, Share panel, `/c/:slug` read-only page with noindex, `/privacy`. Logo + favicon added. 102 tests pass. Checkpoint B done.

- **2026-12-10** — Phase 3 done: `/api/classify` + `/api/report` via AI Gateway (`claude-haiku-5-5`), strict validation, rule/template fallbacks with labels, classify rate limit, size limits. 87 tests pass. Checkpoint A done. Merged to `main` (`22e258e`); live AI + rate limit checked.

- **2026-12-10** — Phase 2 done: 3D city + UI + upload wired (rules only). 70 tests pass. Commit `356bd0d`. Merged to `main`.
- **2026-12-10** — M1 done: live at https://hourtown.netlify.app, `/api/health` ok, AI Gateway env present.
- **2026-12-10** — Phase 1 done: calendar core + 7 hand-written fixtures + sample city. 58 tests pass. Gate 0.1 passed on fixtures.
- **2026-12-10** — Phase 0 done: Vite + React scaffold, ESLint (flat, zero warnings), Vitest, `verify`, `shots`, `netlify.toml`, `/api/health`, tokens + `look.js`. 8 tests pass. Commit `3d20cc8`. Merged to `main` for M1.
- **2026-12-10** — Credits plan added: `dev` branch + milestone merges, rules-first AI, daily AI cap, no API key needed.
- **2026-12-10** — Docs set up (PRD, CLAUDE, PROJECT_STATE, ROADMAP, README, REAL_VS_MOCKED) and look prototype added.
