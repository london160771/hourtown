import { describe, it, expect, vi, afterEach } from "vitest";
import { classifyTitles } from "../netlify/lib/ai/service.mjs";

const env = { NETLIFY_AI_GATEWAY_KEY: "test-key", NETLIFY_AI_GATEWAY_URL: "http://gateway.test" };
const budget = { take: async () => true };

describe("AI gateway errors are reported with their status (FR-AI-001)", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("falls back to rules and names the gateway's HTTP status", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "test-key");
    vi.stubEnv("ANTHROPIC_BASE_URL", "http://gateway.test");
    vi.stubGlobal("fetch", async () => new Response(JSON.stringify({ type: "error", error: { type: "rate_limit_error", message: "limit" } }), { status: 429, headers: { "content-type": "application/json" } }));
    const result = await classifyTitles(["Weekly sync"], env, budget);
    expect(result.sortedBy).toBe("rules");
    expect(result.error).toMatchObject({ code: "ai_unavailable", reason: "request_failed", upstreamStatus: 429 });
  });
});
