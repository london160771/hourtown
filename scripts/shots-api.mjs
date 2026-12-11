import { readFile } from "node:fs/promises";

export const SHOT_SLUG = "Abcdefgh2345";
export const SHOT_SLUG_B = "Zyxwvuts6789";

async function sharedSummary() {
  const sample = JSON.parse(await readFile("src/data/sample-city.json", "utf8"));
  return { ...sample, sample: false };
}

export async function fakeCitiesApi(page) {
  const summary = await sharedSummary();
  await page.route("**/api/cities", (route) => route.fulfill({ status: 201, json: { slug: SHOT_SLUG, deleteKey: "shot-delete-key" } }));
  await page.route(`**/api/cities/${SHOT_SLUG}`, (route) => route.fulfill({ json: { summary } }));
  await page.route(`**/api/cities/${SHOT_SLUG_B}`, (route) => route.fulfill({ json: { summary: { ...summary, netlify: null, sortedBy: "rules", months: [...summary.months].reverse() } } }));
}

async function fixture(name) {
  return JSON.parse(await readFile(`tests/fixtures/netlify/${name}.json`, "utf8"));
}

export async function fakeNetlifyApi(page) {
  const bodies = { "/api/v1/sites": await fixture("sites"), "/api/v1/sites/site-a/deploys": await fixture("deploys-site-a"), "/api/v1/sites/site-b/deploys": await fixture("deploys-site-b") };
  await page.route("https://api.netlify.com/**", (route) => {
    const url = new URL(route.request().url());
    const body = url.searchParams.get("page") === "1" ? bodies[url.pathname] ?? [] : [];
    return route.fulfill({ json: body, headers: { "access-control-allow-origin": "*" } });
  });
}
