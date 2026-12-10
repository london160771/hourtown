# Real vs. mocked — Hourtown

Stated plainly. Kept in line with PRD §17 and the UI.

| Part | Real or mocked | Proof |
|---|---|---|
| Your city (from your `.ics`) | Real | Fixture tests `tests/calendar-*.test.js` (live upload: fill in when verified) |
| Sample city | Made-up data, seeded, always labelled "Sample city — made-up data" | `src/data/sample-city.json` + totals test |
| AI sorting of events | Real — Netlify AI Gateway (`claude-haiku-5-5`) | Live `/api/classify` returned `sortedBy:"ai"` on 2026-12-10; `tests/ai-functions.test.js` |
| Mayor's report | Real — Netlify AI Gateway; numbers and months filled in by the app, not the AI | `tests/ai-validate.test.js`, `tests/ai-merge.test.js`; live `/api/report` 2026-12-10 |
| Shared cities | Real — Netlify Database | `tests/cities.test.js`; live save/open/delete on 2026-12-10 |
| Netlify district | Real — your own Netlify sites and deploys | [live check — fill in] |
| AI in tests / local dev | Mocked (`HOURTOWN_AI_MOCK=1`), never in production | `/api/health` |

**Fallbacks:** if AI Gateway fails, events are sorted with simple rules and the UI says "Sorted with simple rules"; the report uses a fixed template and says "Short report (AI unavailable)". If the Database fails, the city still shows but can't be shared yet.

**Not built yet:** the real Netlify district (Phase 5). The sample city's Netlify district uses made-up data and is labelled as sample. This line is updated as phases land.
