import { readFile } from "node:fs/promises";

export const SHOT_SLUG = "Abcdefgh2345";

async function sharedSummary() {
  const sample = JSON.parse(await readFile("src/data/sample-city.json", "utf8"));
  return { ...sample, sample: false };
}

export async function fakeCitiesApi(page) {
  const summary = await sharedSummary();
  await page.route("**/api/cities", (route) => route.fulfill({ status: 201, json: { slug: SHOT_SLUG, deleteKey: "shot-delete-key" } }));
  await page.route(`**/api/cities/${SHOT_SLUG}`, (route) => route.fulfill({ json: { summary } }));
}
