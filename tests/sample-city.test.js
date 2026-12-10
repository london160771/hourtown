import { describe, it, expect } from "vitest";
import sample from "../src/data/sample-city.json";
import { generateSample } from "../src/core/sample/generate.js";
import { yearTotals } from "../src/core/summary/totals.js";

describe("sample city (PRD §19, INV-5)", () => {
  it("matches the committed JSON exactly (deterministic seed)", () => {
    expect(generateSample()).toEqual(sample);
    expect(generateSample()).toEqual(generateSample());
  });

  it("is labelled as sample data", () => {
    expect(sample.sample).toBe(true);
  });

  it("locks the totals", () => {
    expect(yearTotals(sample)).toEqual({ meetingHours: 387, focusHours: 388, cancelled: 38, travelDays: 16, deploys: 147 });
  });

  it("has the summary shape: 12 months, series ids and Netlify sites", () => {
    expect(sample.months).toHaveLength(12);
    expect(sample.series.map((s) => s.id)).toEqual(["s1", "s2", "s3", "s4", "s5", "s6", "s7"]);
    sample.netlify.sites.forEach((site) => expect(site.deploysByMonth).toHaveLength(12));
    expect(Object.keys(sample).sort()).toEqual(["createdAt", "months", "netlify", "report", "reportBy", "series", "sortedBy", "v", "year", "sample"].sort());
  });
});
