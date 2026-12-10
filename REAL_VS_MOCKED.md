# Real vs. mocked — Hourtown

Stated plainly. Kept in line with PRD §17 and the UI.

| Part | Real or mocked | Proof |
|---|---|---|
| Your city (from your `.ics`) | Real | Fixture tests `tests/calendar-*.test.js` (live upload: fill in when verified) |
| Sample city | Made-up data, seeded, always labelled "Sample city — made-up data" | `src/data/sample-city.json` + totals test |
| AI sorting of events | Real — Netlify AI Gateway | [live check — fill in] |
| Mayor's report | Real — Netlify AI Gateway; numbers filled in by the app, not the AI | [test name — fill in] |
| Shared cities | Real — Netlify Database | [example link — fill in] |
| Netlify district | Real — your own Netlify sites and deploys | [live check — fill in] |
| AI in tests / local dev | Mocked (`HOURTOWN_AI_MOCK=1`), never in production | `/api/health` |

**Fallbacks:** if AI Gateway fails, events are sorted with simple rules and the UI says "Sorted with simple rules". If the Database fails, the city still shows but can't be shared yet.

**Not built yet:** the city view, AI, sharing and the Netlify district. Built so far: landing placeholder, `/api/health`, the calendar core and the sample city data. This line is updated as phases land.
