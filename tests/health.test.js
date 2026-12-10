import { describe, it, expect } from "vitest";
import handler, { config } from "../netlify/functions/health.mjs";
import { healthStatus } from "../netlify/lib/health-status.mjs";

describe("health function", () => {
  it("is served at /api/health", () => {
    expect(config.path).toBe("/api/health");
  });

  it("returns ok JSON with ai and db flags", async () => {
    const response = await handler(new Request("http://localhost/api/health"));
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");
    const body = await response.json();
    expect(body.ok).toBe(true);
    expect(typeof body.ai).toBe("boolean");
    expect(typeof body.db).toBe("boolean");
  });

  it("reports AI as unavailable when the gateway variables are missing", () => {
    expect(healthStatus({})).toEqual({ ok: true, ai: false, aiMock: false, db: false });
    expect(healthStatus({ NETLIFY_DB_URL: "postgres://x" }).db).toBe(true);
  });

  it("reports AI as available when both gateway variables are set", () => {
    const status = healthStatus({ NETLIFY_AI_GATEWAY_KEY: "k", NETLIFY_AI_GATEWAY_URL: "https://gw" });
    expect(status.ai).toBe(true);
    expect(status.aiMock).toBe(false);
  });

  it("reports the AI mock so it can never hide in production", () => {
    const status = healthStatus({ HOURTOWN_AI_MOCK: "1" });
    expect(status.aiMock).toBe(true);
  });
});
