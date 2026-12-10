import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { createAiBudget } from "../netlify/lib/db/aiBudget.mjs";
import { classifyTitles } from "../netlify/lib/ai/service.mjs";

function countingSql() {
  const counts = new Map();
  return async (strings, ...values) => {
    const kind = values[0];
    counts.set(kind, (counts.get(kind) ?? 0) + 1);
    return [{ count: counts.get(kind) }];
  };
}

const GATEWAY = { NETLIFY_AI_GATEWAY_KEY: "k", NETLIFY_AI_GATEWAY_URL: "https://gateway.invalid" };

describe("daily AI cap (PRD FR-SAFE-003)", () => {
  let errors;
  const originalError = console.error;
  beforeEach(() => {
    errors = [];
    console.error = (...args) => errors.push(args);
  });
  afterEach(() => {
    console.error = originalError;
  });

  it("allows calls up to the cap, per kind", async () => {
    const budget = createAiBudget(countingSql(), { classify: 2, report: 1 });
    expect([await budget.take("classify"), await budget.take("classify"), await budget.take("classify")]).toEqual([true, true, false]);
    expect([await budget.take("report"), await budget.take("report")]).toEqual([true, false]);
  });

  it("returns rules without calling AI at the cap", async () => {
    const result = await classifyTitles(["Weekly sync"], GATEWAY, { take: async () => false });
    expect(result).toMatchObject({ sortedBy: "rules", items: [], error: { code: "ai_unavailable", reason: "daily_cap" } });
  });

  it("fails closed when the counter can't be read", async () => {
    const result = await classifyTitles(["Weekly sync"], GATEWAY, { take: async () => { throw new Error("db down"); } });
    expect(result.error.reason).toBe("budget_unavailable");
    expect(errors).toHaveLength(1);
  });
});
