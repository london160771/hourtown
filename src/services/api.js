import { HourtownError } from "../core/errors.js";

const AI_CLIENT_TIMEOUT_MS = 22000;
const RATE_LIMITED = 429;

async function postJson(path, body, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (response.status === RATE_LIMITED) throw new HourtownError("rate_limited");
    if (!response.ok) throw new HourtownError("ai_unavailable", { status: response.status });
    return await response.json();
  } catch (cause) {
    if (cause instanceof HourtownError) throw cause;
    throw new HourtownError("ai_unavailable", { reason: cause?.name === "AbortError" ? "timeout" : "network" });
  } finally {
    clearTimeout(timer);
  }
}

function aiOutcome(result) {
  return result.sortedBy === "ai" ? { ok: true, result } : { ok: false, error: result.error || new HourtownError("ai_unavailable").toJSON() };
}

export async function classifyRemote(titles) {
  if (titles.length === 0) return { ok: false, error: null };
  try {
    return aiOutcome(await postJson("/api/classify", { titles }, AI_CLIENT_TIMEOUT_MS));
  } catch (error) {
    return { ok: false, error: error.toJSON() };
  }
}

export async function reportRemote(stats) {
  try {
    return aiOutcome(await postJson("/api/report", { stats }, AI_CLIENT_TIMEOUT_MS));
  } catch (error) {
    return { ok: false, error: error.toJSON() };
  }
}
