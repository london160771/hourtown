import { describe, it, expect } from "vitest";
import sample from "../src/data/sample-city.json";
import { FALLBACK_TEMPLATE, fillReport, reportValues } from "../src/core/report/template.js";

describe("report placeholders (FR-AI-002, INV-4)", () => {
  it("fills every placeholder from the summary", () => {
    const text = fillReport(FALLBACK_TEMPLATE, reportValues(sample));
    expect(text).not.toMatch(/\{\w+\}/);
    expect(text).toContain("October");
  });

  it("has no digits in the template itself", () => {
    expect(FALLBACK_TEMPLATE).not.toMatch(/\d/);
  });

  it("leaves unknown placeholders untouched instead of inventing values", () => {
    expect(fillReport("{nope} and {year}", { year: 2026 })).toBe("{nope} and 2026");
  });
});
