import { isValidSummary } from "../../../src/core/summary/validate.js";
import { BODY_LIMITS, SLUG_ATTEMPTS } from "../config.mjs";
import { json, readJson, errorResponse, badRequest, RequestError } from "../http.mjs";
import { hashKey, isSlug, keyMatches, newDeleteKey, newSlug } from "./keys.mjs";

const SAVE_KEYS = ["summary"];

async function saveCity(req, store) {
  const body = await readJson(req, BODY_LIMITS.save);
  const onlySummary = body && typeof body === "object" && Object.keys(body).every((k) => SAVE_KEYS.includes(k));
  if (!onlySummary || !isValidSummary(body.summary)) return errorResponse("invalid_summary", 400);
  const deleteKey = newDeleteKey();
  for (let attempt = 0; attempt < SLUG_ATTEMPTS; attempt += 1) {
    const slug = newSlug();
    if (await store.insert(slug, body.summary, hashKey(deleteKey))) return json({ slug, deleteKey }, 201);
  }
  return errorResponse("save_failed", 503, { reason: "slug_collision" });
}

async function readCity(slug, store) {
  const city = isSlug(slug) ? await store.find(slug) : null;
  return city ? json({ summary: city.summary }) : errorResponse("city_not_found", 404);
}

async function deleteCity(req, slug, store) {
  const city = isSlug(slug) ? await store.find(slug) : null;
  if (!city) return errorResponse("city_not_found", 404);
  if (!keyMatches(req.headers.get("x-delete-key"), city.deleteKeyHash)) return errorResponse("forbidden", 403);
  await store.remove(slug);
  return json({ ok: true });
}

async function route(req, slug, store) {
  if (req.method === "POST" && !slug) return saveCity(req, store);
  if (req.method === "GET" && slug) return readCity(slug, store);
  if (req.method === "DELETE" && slug) return deleteCity(req, slug, store);
  return errorResponse("bad_request", 405, { reason: "method_not_allowed" });
}

export async function handleCities(req, slug, store) {
  try {
    return await route(req, slug, store);
  } catch (error) {
    if (error instanceof RequestError) return badRequest(error);
    throw error;
  }
}
