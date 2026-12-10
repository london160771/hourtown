import { HourtownError } from "../core/errors.js";

const RATE_LIMITED = 429;
const KEY_PREFIX = "hourtown:delete:";
const SERVER_CODES = new Set(["invalid_summary", "save_failed", "city_not_found", "city_unavailable", "forbidden"]);

async function request(path, init, fallbackCode) {
  let response;
  try {
    response = await fetch(path, init);
  } catch {
    throw new HourtownError(fallbackCode, { reason: "network" });
  }
  if (response.status === RATE_LIMITED) throw new HourtownError("rate_limited");
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new HourtownError(SERVER_CODES.has(body?.error?.code) ? body.error.code : fallbackCode, { status: response.status });
  if (!body) throw new HourtownError(fallbackCode, { reason: "bad_response" });
  return body;
}

export function saveCity(summary) {
  return request("/api/cities", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ summary }) }, "save_failed");
}

export async function loadCity(slug) {
  return (await request(`/api/cities/${encodeURIComponent(slug)}`, { method: "GET" }, "city_unavailable")).summary;
}

export function deleteCity(slug, deleteKey) {
  return request(`/api/cities/${encodeURIComponent(slug)}`, { method: "DELETE", headers: { "x-delete-key": deleteKey } }, "city_unavailable");
}

export function rememberDeleteKey(slug, key) {
  try {
    window.localStorage.setItem(KEY_PREFIX + slug, key);
    return true;
  } catch {
    return false;
  }
}

export function deleteKeyFor(slug) {
  try {
    return window.localStorage.getItem(KEY_PREFIX + slug);
  } catch {
    return null;
  }
}

export function forgetDeleteKey(slug) {
  try {
    window.localStorage.removeItem(KEY_PREFIX + slug);
    return true;
  } catch {
    return false;
  }
}

export function shareUrl(slug) {
  return `${window.location.origin}/c/${slug}`;
}
