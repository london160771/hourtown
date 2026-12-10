# PROJECT_STATE — Hourtown

> Where the project actually stands right now. A progress log, not requirements (those live in `PRD.md`).
> Update at the end of every phase. Only write what was verified — never what "should" work.
> If this file and the repo disagree, the repo wins. Fix this file.

**Last updated:** 2026-12-10 · **By:** Adesope (docs set up) · **Commit:** `[ ]`

---

## 1. Right now

- **Active phase:** Phase 0 — Foundation (PRD §27)
- **Status:** Not started
- **Next step:** scaffold the Vite + React app and `npm run verify`
- **Blocked by:** nothing

## 2. Phase tracker

| Phase (PRD §27) | Status | Verified on | Commit | Review checkpoint |
|---|---|---|---|---|
| 0 — Foundation | Not started | | | — |
| M1 — Owner connects repo to Netlify | Not started | | | — |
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
| Full gate | `npm run verify` | — | |
| Tests | `npm test` | — | |
| Lint | `npm run lint` | — | |
| Build | `npm run build` | — | |
| Screenshots 1280 + 390 | `npm run shots` | — | |
| Sample city totals (PRD §19) | test | — | |
| Live health | `curl <live>/api/health` | — | |

Test counts here are the only ones quoted in README and the submission.

## 4. What works (verified)

- Nothing yet. Look prototype exists at `docs/prototype.html` (reference only, not app code).

## 5. Real vs mocked right now

See `REAL_VS_MOCKED.md`. Short version: nothing built yet.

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

- None yet.

## 9. Handoff notes

- **Read first:** `CLAUDE.md`, the PRD sections for the active phase, then this file.
- **Branch:** `dev` (daily work), `main` (production, milestone merges only) · **Uncommitted work:** no
- **Env vars needed:** `VITE_NETLIFY_CLIENT_ID` (Phase 5, public), `HOURTOWN_AI_MOCK` (tests/local only)
- **Watch out for:** AI Gateway needs one production deploy first; never push to `main` after Dec 15, 08:59 WAT.

## 10. Build log

Newest first. One line per phase or meaningful change.

- **2026-12-10** — Credits plan added: `dev` branch + milestone merges, rules-first AI, daily AI cap, no API key needed.
- **2026-12-10** — Docs set up (PRD, CLAUDE, PROJECT_STATE, ROADMAP, README, REAL_VS_MOCKED) and look prototype added.
