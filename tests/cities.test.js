import { describe, it, expect, beforeEach } from "vitest";
import { handleCities } from "../netlify/lib/cities/handler.mjs";
import { hashKey, isSlug, keyMatches, newDeleteKey, newSlug } from "../netlify/lib/cities/keys.mjs";
import cities, { config } from "../netlify/functions/cities.mjs";
import sample from "../src/data/sample-city.json";

function memoryStore() {
  const rows = new Map();
  return {
    rows,
    async insert(slug, summary, deleteKeyHash) {
      if (rows.has(slug)) return false;
      rows.set(slug, { summary: JSON.parse(JSON.stringify(summary)), deleteKeyHash });
      return true;
    },
    async find(slug) {
      return rows.get(slug) ?? null;
    },
    async remove(slug) {
      return rows.delete(slug);
    },
  };
}

const summary = () => structuredClone({ ...sample, sample: false });
const save = (body) => new Request("http://localhost/api/cities", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
const at = (slug, init) => new Request(`http://localhost/api/cities/${slug}`, init);

describe("cities API (PRD FR-SHARE-001/002/003, FR-SAFE-002, INV-2)", () => {
  let store;
  beforeEach(() => {
    store = memoryStore();
  });

  it("saves only the summary and returns an unlisted slug and a delete key", async () => {
    const response = await handleCities(save({ summary: summary() }), undefined, store);
    expect(response.status).toBe(201);
    const { slug, deleteKey } = await response.json();
    expect(slug.length).toBeGreaterThanOrEqual(10);
    expect(isSlug(slug)).toBe(true);
    const row = store.rows.get(slug);
    expect(row.summary).toEqual(summary());
    expect(row.deleteKeyHash).not.toContain(deleteKey);
  });

  it("rejects extra fields with invalid_summary", async () => {
    for (const body of [{ summary: { ...summary(), raw: "x" } }, { summary: summary(), ics: "x" }, { summary: sample }]) {
      const response = await handleCities(save(body), undefined, store);
      expect(response.status).toBe(400);
      expect((await response.json()).error.code).toBe("invalid_summary");
    }
    expect(store.rows.size).toBe(0);
  });

  it("opens a saved city and reports unknown slugs", async () => {
    const { slug } = await (await handleCities(save({ summary: summary() }), undefined, store)).json();
    const opened = await handleCities(at(slug), slug, store);
    expect((await opened.json()).summary).toEqual(summary());
    const missing = await handleCities(at("zzzzzzzzzzzz"), "zzzzzzzzzzzz", store);
    expect(missing.status).toBe(404);
    expect((await missing.json()).error.code).toBe("city_not_found");
    expect((await handleCities(at("../etc"), "../etc", store)).status).toBe(404);
  });

  it("deletes only with the right key", async () => {
    const { slug, deleteKey } = await (await handleCities(save({ summary: summary() }), undefined, store)).json();
    const wrong = await handleCities(at(slug, { method: "DELETE", headers: { "x-delete-key": "nope" } }), slug, store);
    expect(wrong.status).toBe(403);
    expect((await wrong.json()).error.code).toBe("forbidden");
    const right = await handleCities(at(slug, { method: "DELETE", headers: { "x-delete-key": deleteKey } }), slug, store);
    expect(await right.json()).toEqual({ ok: true });
    expect(store.rows.size).toBe(0);
  });

  it("rejects large bodies and unknown methods", async () => {
    const big = { summary: { ...summary(), report: "x".repeat(300 * 1024) } };
    expect((await handleCities(save(big), undefined, store)).status).toBe(413);
    expect((await handleCities(at("abc", { method: "PUT" }), "abc", store)).status).toBe(405);
  });

  it("fails closed when the Database is not configured", async () => {
    const saved = process.env.NETLIFY_DB_URL;
    delete process.env.NETLIFY_DB_URL;
    const response = await cities(save({ summary: summary() }), {});
    expect(response.status).toBe(503);
    expect((await response.json()).error).toMatchObject({ code: "save_failed", retryable: true });
    const opened = await cities(at("abcdefghijkm"), { params: { slug: "abcdefghijkm" } });
    expect((await opened.json()).error.code).toBe("city_unavailable");
    if (saved !== undefined) process.env.NETLIFY_DB_URL = saved;
  });

  it("is served on the documented paths with a rate limit", () => {
    expect(config.path).toEqual(["/api/cities", "/api/cities/:slug"]);
    expect(config.rateLimit.windowLimit).toBeGreaterThan(0);
  });

  it("makes random slugs and keys and checks keys by hash", () => {
    expect(newSlug()).not.toBe(newSlug());
    const key = newDeleteKey();
    expect(keyMatches(key, hashKey(key))).toBe(true);
    expect(keyMatches("other", hashKey(key))).toBe(false);
    expect(keyMatches(undefined, hashKey(key))).toBe(false);
  });
});
