import { describe, it, expect } from "vitest";
import { isValidSummary } from "../src/core/summary/validate.js";
import sample from "../src/data/sample-city.json";

const real = () => structuredClone({ ...sample, sample: false });

describe("summary validation (PRD INV-2, §14)", () => {
  it("accepts a summary in the §14 shape", () => {
    expect(isValidSummary(real())).toBe(true);
  });

  it("rejects the sample city and extra fields anywhere", () => {
    expect(isValidSummary(sample)).toBe(false);
    expect(isValidSummary({ ...real(), rawIcs: "BEGIN:VCALENDAR" })).toBe(false);
    const extraMonth = real();
    extraMonth.months[0].attendees = ["sam@example.com"];
    expect(isValidSummary(extraMonth)).toBe(false);
    const extraSeries = real();
    extraSeries.series[0].title = "1:1 with Sam";
    expect(isValidSummary(extraSeries)).toBe(false);
  });

  it("rejects wrong types, long labels, unknown categories and broken references", () => {
    const cases = [
      (s) => (s.months = s.months.slice(1)),
      (s) => (s.series[0].label = "x".repeat(41)),
      (s) => (s.series[0].category = "party"),
      (s) => (s.months[0].meetingHours = -1),
      (s) => (s.months[0].series = [{ id: "s99", hours: 1 }]),
      (s) => (s.sortedBy = "magic"),
      (s) => (s.createdAt = "not a date"),
      (s) => (s.netlify.sites[0].deploysByMonth = [1]),
    ];
    for (const breakIt of cases) {
      const s = real();
      breakIt(s);
      expect(isValidSummary(s)).toBe(false);
    }
  });

  it("accepts a summary without a Netlify district", () => {
    expect(isValidSummary({ ...real(), netlify: null })).toBe(true);
  });
});
