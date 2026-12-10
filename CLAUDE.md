# CLAUDE.md — Hourtown

> Single rules file for every agent. Point to PRD sections, don't copy them.
> Codex reads AGENTS.md by default, so start Codex prompts with "Read CLAUDE.md and PRD.md first."

## 1. What this is

**Hourtown** — a year-in-review web app that turns your 2026 calendar (and your Netlify deploys) into a small 3D city you can explore.
Tagline: Your year in time, built as a tiny city you can explore.
Hackathon: Netlify Unwrapped, Week 2, theme Year in review, primitives AI Gateway + Database.
Official deadline: **Dec 15, 2026, 08:59 WAT** (Dec 14, 11:59 PM PT). **Internal cutoff: Dec 14, 2026, 11:00 PM WAT.**

Memorable flow: `DROP YOUR CALENDAR → YOUR CITY BUILDS → TAP A TOWER → SEE THE REAL HOURS → SHARE YOUR CITY`

Core guarantee: **Every building comes from your real data, and your raw calendar is never stored.**

**This is a public product for anyone, not a demo for one user or for judges.** Build for strangers: any calendar app, any time zone, any year in the file, no account, on any device. Never hard-code the owner's data, account, time zone or Netlify team. Judges use the same public path as everyone else.

Look reference: `docs/prototype.html`. Open it and match its look and feel (lighting by month, December night, toy-town style).

## 2. Source of truth

One source of truth for requirements: **`PRD.md`**. Read in this order before any work:
1. `PRD.md` — the section for the part you're building.
2. `PROJECT_STATE.md` — what is actually done. Progress log, not requirements.
3. The code. The repo is the final truth for what exists.

Rules:
- Cite the PRD section you're building against (e.g. "PRD §10 FR-CAL-001").
- **The PRD is corrected by evidence.** If a library, API or Netlify feature behaves differently than the PRD says, fix the PRD, log the raw evidence in PRD §16, and continue with the corrected plan.
- Never resolve a conflict by silently changing scope. Update the PRD first.

## 3. Resolved decisions — do not re-litigate

See **PRD §16**. Reopen one only with new evidence, and log the change there.

## 4. Commands

Fill these in Phase 0 and keep them true. Never guess a command — read `package.json`.

```bash
npm install          # install
npm run dev          # local dev (Vite)
npm test             # Vitest
npm run lint         # ESLint, zero warnings
npm run build        # production build
npm run verify       # lint + test + build (the gate)
npm run shots        # Playwright screenshots → shots/ (1280x800 and 390x844)
```

## 5. Scope

P0 / P1 / Never: **PRD §26**. Screens: **PRD §21**. Endpoints: **PRD §14** (no extras).
- Not supporting the core flow → don't build it. New ideas → `ROADMAP.md`, then move on.
- One complete vertical slice beats five half-features.

## 6. Invariants

Project invariants, state machine and error codes: **PRD §11**. Always:
- **Fail closed, stay useful:** if AI, Database or Netlify fails, show what's real and say what's missing. Never invent a value.
- **One source:** every number on screen is read from the city summary (PRD §14). Components never recompute numbers on their own.
- **Privacy:** the raw calendar stays in the browser. Only trimmed titles go to `/api/classify`. Only the summary goes to the Database.
- **Credits:** the Free plan has 300 credits a month for everything. Each production deploy (merge to `main`) costs 15. Keep AI calls tiny: rules first, max 80 titles, cheapest capable model, daily cap (PRD FR-SAFE-003). No API key is needed — AI Gateway uses Netlify's keys.
- **Public safety:** every `/api/*` function has size limits and rate limits (PRD FR-SAFE-001). Shared cities are unlisted and deletable.
- **Structured errors only:** every failure has a stable `code`, `retryable`, `nextAction`. No bare catch, no swallowed errors.

## 7. Honesty rules

- Never fabricate data, metrics, test counts or screenshots.
- The sample city is the only made-up data and always shows its "Sample city — made-up data" label.
- AI fallbacks are always visible in the UI ("Sorted with simple rules").
- `HOURTOWN_AI_MOCK=1` is for tests and local dev only. Never set it in Netlify production env.
- Report test counts only after they pass. Label performance numbers as targets until measured.
- Keep `REAL_VS_MOCKED.md`, PRD §17 and the UI in agreement.

## 8. Framework gotchas (check installed versions first)

- **React Three Fiber / drei:** match versions to the installed React major (R3F v9 ↔ React 19). Pin exact versions. Use `<instancedMesh>` for repeated objects (towers, trees, rubble).
- **three:** never create geometries/materials inside render loops; reuse them. Dispose on unmount.
- **Vite:** any `VITE_` env var ships to the browser. Only `VITE_NETLIFY_CLIENT_ID` (public) may use it.
- **Netlify Functions:** use the modern format (`export default async (req, context) => Response` with `export const config = { path: "/api/..." }`). Check the current docs.
- **AI Gateway:** env vars are injected only after the site has had **one production deploy**. Not available in this cloud environment's local dev. Use the provider SDK zero-config constructor as the docs show. Read https://docs.netlify.com/build/ai-gateway/overview/ for the current model list; don't guess model IDs.
- **Netlify Database:** read https://docs.netlify.com/build/data-and-storage/netlify-database/ before writing DB code. Don't invent its API. Stub it in unit tests.
- **ical.js:** register VTIMEZONEs before expanding; use the recurrence iterator with an end bound (Dec 31 of the selected year) — never iterate unbounded.
- **Google Calendar exports a .zip** of `.ics` files. Unzip in the browser (`fflate`).
- **Headless WebGL for screenshots:** launch Chromium with `--use-gl=swiftshader --enable-webgl --ignore-gpu-blocklist`. Wait for the build animation before taking the screenshot.

## 9. Code quality

- No comments. Names and structure explain the code.
- Small single-purpose files (split past ~200 lines). Pure core in `src/core/`, side effects at the edges.
- No dead code, no TODOs, no magic numbers (constants in config files).
- Plain CSS (no Tailwind). Reuse the prototype's tokens and lighting values.
- Zero lint warnings. Never commit secrets or real calendar data (fixtures are hand-written).

## 10. Continuous phase workflow (cloud agent)

You work through the phases in **PRD §27** in order, **without waiting for approval between phases**.

For each phase:
1. **Start:** name the phase, list its acceptance criteria from PRD §27, inspect the current code, plan the smallest changes.
2. **Build** only that phase. Don't start the next phase early. Don't bundle future work.
3. **Verify:** run `npm run verify` and **read the real output** (beware `cmd | tail` — the exit code is tail's). For UI phases, run `npm run shots` and **look at the screenshots**, including 390 px.
4. **Compare against the docs:** go through every acceptance criterion and requirement for the phase. Each one is either met (say how you checked) or not.
5. **If anything is not met:** fix it and repeat step 3–4. Don't move on with a known gap.
6. **Update** `PROJECT_STATE.md` (tracker, verification table, build log, handoff notes) and any PRD/ROADMAP changes.
7. **Commit and push** (§13). Then write a short phase report in the chat (files changed, real test results, what was checked, limitations, ROADMAP additions, commit hash).
8. **Continue** straight into the next phase.

**When a check can only happen on the live site** (AI Gateway, Database, OAuth): first try to reach the live URL from this environment (e.g. `curl https://<site>/api/health`). If the network blocks it, finish everything you can, push, and stop with a manual-step guide asking the owner to open a specific URL and report what they see.

**Decisions:** if something is unclear, decide using PRD §8 principles, log the decision in PRD §16, and keep going. Only stop for a decision that costs money, can't be undone, or changes what the owner submits.

## 11. When to stop: manual steps only

Stop **only** when the owner must do something you can't (accounts, dashboards, secrets, testing with their real data, submitting). Before stopping: commit and push everything, update `PROJECT_STATE.md` ("Blocked by: owner — M#").

Use exactly this format, in very simple words:

```
ACTION NEEDED — [short title] (about [N] minutes)

Why: [one sentence]

Steps:
1. [one click or one action per line, with the exact button names]
2. ...

When you're done, reply with: [exactly what to send back, e.g. "done" + the live URL]
```

Known manual steps (fill in exact details when you reach them; check Netlify's current UI wording in the docs first):
- **M1 (after Phase 0) — Connect the repo to Netlify:** create a Netlify account if needed (free, credit-based plan); Add new project → Import from Git → GitHub → pick this repo, production branch `main` → Deploy; turn on branch deploys for `dev`; copy the live URL and the `dev` branch URL. Also ask the owner to try their own calendar export on the live site once Phase 2 is live (real-data check).
- **M2 (start of Phase 5) — Create the Netlify OAuth app:** Netlify → User settings → Applications → OAuth → New OAuth app; redirect URI = `<live URL>/oauth/callback`; add the client ID as env var `VITE_NETLIFY_CLIENT_ID` in the project's environment variables; trigger a redeploy.
- **M3 (end of Phase 6) — Submit:** give the owner `SUBMISSION.md` with every field ready to paste and the form link (https://www.netlify.com/unwrapped/submit/).

## 12. Review checkpoints

At each checkpoint, do a self-review pass before committing: re-read the phase diff against the PRD sections it touches, look for invariant breaks (PRD §11), privacy leaks (INV-1, INV-2) and swallowed errors. Fix what you find. If a stronger model is available for review, use it here.
- **Checkpoint A** — end of Phase 3 (AI Gateway).
- **Checkpoint B** — end of Phase 4 (Database).
- **Checkpoint C** — end of Phase 6 (before submission).

## 13. Git

- **Work on the `dev` branch.** Commit and push to `dev` at the end of every phase, after `npm run verify` passes and the phase matches the docs. No approval needed. Pushes to `dev` make branch deploys, not production deploys — confirm this in Netlify's billing docs at Phase 0 and log it in PRD §16.
- **Merge `dev` → `main` only at milestones** (each one is a production deploy = 15 credits): end of Phase 0 (needed for M1 and to switch on AI Gateway), Phase 2, Phase 3, Phase 4, Phase 5, Phase 6. Never merge for small fixes alone; batch them.
- Inside a long phase you may commit smaller working steps; push at least once per phase.
- Plain conventional messages: `feat: phase 2 — city renders sample year`, `fix:`, `docs:`, `test:`.
- `main` = production (live site). `dev` = daily work.
- Never force-push, never rewrite history, never commit secrets or `.env` files.
- Report the pushed commit hash in the phase report and in `PROJECT_STATE.md`.

## 14. Deadline discipline

- **After the internal cutoff (Dec 14, 11:00 PM WAT):** no new features. Fixes only (broken links, README errors, secrets).
- **After the official deadline (Dec 15, 08:59 WAT): do not push or merge to `main` at all** until winners are announced (Dec 18). Pushing triggers a production deploy, which can disqualify the entry. Park work on a separate branch.

## 15. Definition of done

Project checklist: **PRD §30**. A phase is done only when its PRD §27 acceptance criteria pass, `npm run verify` passes, `PROJECT_STATE.md` is updated, and the work is pushed.
