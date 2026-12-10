import { describe, it, expect, beforeEach, afterEach } from "vitest";
import classify, { config as classifyConfig } from "../netlify/functions/classify.mjs";
import report, { config as reportConfig } from "../netlify/functions/report.mjs";
import { FALLBACK_TEMPLATE } from "../src/core/report/template.js";

const GATEWAY_VARS = ["HOURTOWN_AI_MOCK", "NETLIFY_AI_GATEWAY_KEY", "NETLIFY_AI_GATEWAY_URL"];

function post(path, body, init = {}) {
  return new Request(`http://localhost${path}`, { method: "POST", headers: { "content-type": "application/json" }, body: typeof body === "string" ? body : JSON.stringify(body), ...init });
}

describe("AI functions (PRD §14, FR-AI-001, FR-AI-002, FR-SAFE-001)", () => {
  let saved;
  beforeEach(() => {
    saved = Object.fromEntries(GATEWAY_VARS.map((k) => [k, process.env[k]]));
    GATEWAY_VARS.forEach((k) => delete process.env[k]);
  });
  afterEach(() => {
    GATEWAY_VARS.forEach((k) => (saved[k] === undefined ? delete process.env[k] : (process.env[k] = saved[k])));
  });

  it("serves the documented paths with a rate limit on classify", () => {
    expect(classifyConfig.path).toBe("/api/classify");
    expect(reportConfig.path).toBe("/api/report");
    expect(classifyConfig.rateLimit.windowLimit).toBeGreaterThan(0);
  });

  it("classifies with the mock when HOURTOWN_AI_MOCK=1", async () => {
    process.env.HOURTOWN_AI_MOCK = "1";
    const body = await (await classify(post("/api/classify", { titles: ["Weekly sync", "Deep work"] }))).json();
    expect(body.sortedBy).toBe("ai");
    expect(body.items.map((i) => i.title)).toEqual(["Weekly sync", "Deep work"]);
  });

  it("falls back to rules with ai_unavailable when the gateway is not configured", async () => {
    const response = await classify(post("/api/classify", { titles: ["Weekly sync"] }));
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.sortedBy).toBe("rules");
    expect(body.items).toEqual([]);
    expect(body.error).toMatchObject({ code: "ai_unavailable", retryable: true, reason: "gateway_not_configured" });
  });

  it("returns the template report when the gateway is not configured", async () => {
    const body = await (await report(post("/api/report", { stats: { meetingHours: 3 } }))).json();
    expect(body.template).toBe(FALLBACK_TEMPLATE);
    expect(body.error.code).toBe("ai_unavailable");
  });

  it("rejects wrong methods, large bodies, bad JSON and too many titles", async () => {
    expect((await classify(new Request("http://localhost/api/classify"))).status).toBe(405);
    expect((await classify(post("/api/classify", { titles: ["x".repeat(70000)] }))).status).toBe(413);
    expect((await classify(post("/api/classify", "{not json"))).status).toBe(400);
    const tooMany = await classify(post("/api/classify", { titles: Array.from({ length: 81 }, (_, i) => `t${i}`) }));
    expect(tooMany.status).toBe(400);
    expect((await tooMany.json()).error).toMatchObject({ code: "bad_request", retryable: false, reason: "invalid_titles" });
    expect((await report(post("/api/report", { stats: { raw: "x" } }))).status).toBe(400);
  });
});
