# Real vs. mocked — Hourtown

Stated plainly. Kept in line with PRD §17 and the UI.

| Part | Real or mocked | Proof |
|---|---|---|
| Your city (from your `.ics`) | Real | Fixture tests `tests/calendar-*.test.js`; owner's real export built a city on the live site 2026-12-11 |
| Sample city | Made-up data, seeded, always labelled "Sample city — made-up data" | `src/data/sample-city.json` + totals test |
| AI sorting of events | Real — Netlify AI Gateway (`claude-haiku-5-5`) | Live `/api/classify` returned `sortedBy:"ai"` on 2026-12-10; `tests/ai-functions.test.js` |
| Mayor's report | Real — Netlify AI Gateway; numbers and months filled in by the app, not the AI | `tests/ai-validate.test.js`, `tests/ai-merge.test.js`; live `/api/report` 2026-12-10 |
| Shared cities | Real — Netlify Database | `tests/cities.test.js`; live save/open/delete on 2026-12-10 |
| Netlify district | Real — your own Netlify sites and production deploys, read in your browser | `tests/netlify-district.test.js`; owner signed in on the live site 2026-12-11 (5 deploys) |
| Year tour captions | Real — read from your city summary; the finale is the Mayor's report | `tests/tour-postcard-compare.test.js`; live tour on the sample city 2026-12-11 |
| Postcard PNG | Real — a render of your city plus the title card's numbers and label | Same test file; live download 2026-12-11 |
| Compare two cities | Real — both cities read from Netlify Database through their share links | Same test file; `noindex` checked live 2026-12-11 |
| AI in tests / local dev | Mocked (`HOURTOWN_AI_MOCK=1`), never in production | `/api/health` |

**Fallbacks:** if AI Gateway fails, events are sorted with simple rules and the UI says "Sorted with simple rules"; the report uses a fixed template and says "Short report (AI unavailable)". If the Database fails, the city still shows but can't be shared yet.

**Made-up data, always labelled:** the sample city (including its Netlify district) is generated from a fixed seed and always shows "Sample city — made-up data".
