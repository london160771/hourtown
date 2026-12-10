# PROJECT_STATE — Hourtown

> Where the project actually stands right now. A progress log, not requirements (those live in `PRD.md`).
> Update at the end of every phase. Only write what was verified — never what "should" work.
> If this file and the repo disagree, the repo wins. Fix this file.

**Last updated:** 2026-12-10 · **By:** Claude (Phase 0) · **Commit:** see build log

---

## 1. Right now

- **Active phase:** M1 — owner connects the repo to Netlify (then Phase 1 — Calendar core)
- **Status:** Phase 0 done and pushed; `dev` merged to `main` (milestone 1)
- **Next step:** Phase 1 — fixtures, parser, recurrence expansion, series, rules, summary, sample city
- **Blocked by:** owner — M1 (connect repo to Netlify; needed before any live check)

## 2. Phase tracker

| Phase (PRD §27) | Status | Verified on | Commit | Review checkpoint |
|---|---|---|---|---|
| 0 — Foundation | Done | 2026-12-10 | `3d20cc8` | — |
| M1 — Owner connects repo to Netlify | Waiting on owner | | | — |
| 1 — Calendar core (Gate 0.1) | Not started | | | — |
| 2 — The city | Not started | | | — |
| 3 — AI Gateway (Gate 0.2) | Not started | | | A |
| 4 — Database + sharing (Gate 0.3) | Not started | | | B |
| M2 — Owner creates Netlify OAuth app | Not started | | | — |
| 5 — Netlify district (Gate 0.4) | Not started | | | — |
| 6 — Polish + submission pack | Not started | | | C |
| M3 — Owner submits | Not started | | | — |
| 7 — P1 extras | Not started | | | — |

Never mark a phase Done until its PRD acceptance criteria pass and it is pushed.

## 3. Last verification

| Check | Command | Result | Date |
|---|---|---|---|
| Full gate | `npm run verify` | Pass (exit 0) | 2026-12-10 |
| Tests | `npm test` | 8 passed, 2 files | 2026-12-10 |
| Lint | `npm run lint` | 0 errors, 0 warnings | 2026-12-10 |
| Build | `npm run build` | Pass (Vite 8.4.2) | 2026-12-10 |
| Screenshots 1280 + 390 | `npm run shots` | landing at 1280×800 and 390×844, checked by eye | 2026-12-10 |
| Sample city totals (PRD §19) | test | — | |
| Live health | `curl <live>/api/health` | — | |

Test counts here are the only ones quoted in README and the submission.

## 4. What works (verified)

- Vite 8 + React 19 app with a placeholder landing (buttons disabled until Phase 2), prototype tokens in `src/styles/tokens.css`.
- Prototype lighting and palette values copied into `src/city/look.js` (tested: 12 values per track, December = night).
- `/api/health` Netlify Function (modern format) in `netlify/functions/health.mjs`; tested through its handler. Not yet checked live (needs M1).
- `netlify.toml`: build `npm run build`, publish `dist`, functions `netlify/functions`, Node 22, SPA redirect.
- `npm run shots` → Playwright (pinned 1.63.0) screenshots in `shots/` (PNG files are git-ignored).
- Look prototype at `docs/prototype.html` (reference only).

## 5. Real vs mocked right now

See `REAL_VS_MOCKED.md`. Short version: only the placeholder landing and `/api/health` exist; no data yet.

## 6. Live proof

| Item | Value |
|---|---|
| Live URL | [ ] |
| Sample city | [ ]/sample |
| Example shared city | [ ] |
| AI Gateway model in use | [ ] |
| Database | [ ] |

## 7. Gate 0 results (PRD §16)

| Premise | Result | Evidence | Date |
|---|---|---|---|
| 1. Calendar parsing | — | | |
| 2. AI Gateway from a Function | — | | |
| 3. Netlify Database | — | | |
| 4. Netlify OAuth + CORS | — | | |

## 8. Known issues and limitations

- `/api/health` returns `db: false` until Phase 4 connects Netlify Database.
- No `/api/*` rate limits yet; they land with the first data endpoints (Phase 3, FR-SAFE-001).
- `npm run shots` needs Chromium; in this cloud container it is pre-installed. On another machine run `npx playwright install chromium` once.

## 9. Handoff notes

- **Read first:** `CLAUDE.md`, the PRD sections for the active phase, then this file.
- **Branch:** `dev` (daily work), `main` (production, milestone merges only) · **Uncommitted work:** no
- **Env vars needed:** `VITE_NETLIFY_CLIENT_ID` (Phase 5, public), `HOURTOWN_AI_MOCK` (tests/local only)
- **Watch out for:** AI Gateway needs one production deploy first; never push to `main` after Dec 15, 08:59 WAT.

## 10. Build log

Newest first. One line per phase or meaningful change.

- **2026-12-10** — Phase 0 done: Vite + React scaffold, ESLint (flat, zero warnings), Vitest, `verify`, `shots`, `netlify.toml`, `/api/health`, tokens + `look.js`. 8 tests pass. Commit `3d20cc8`. Merged to `main` for M1.
- **2026-12-10** — Credits plan added: `dev` branch + milestone merges, rules-first AI, daily AI cap, no API key needed.
- **2026-12-10** — Docs set up (PRD, CLAUDE, PROJECT_STATE, ROADMAP, README, REAL_VS_MOCKED) and look prototype added.
