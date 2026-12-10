import { describe, it, expect } from "vitest";
import { fixtureBytes, summaryOf, seriesOf, column } from "./helpers.js";
import { yearTotals } from "../src/core/summary/totals.js";

const bytes = fixtureBytes("recurring.ics");

describe("recurring fixture (FR-CAL-001/002/003)", () => {
  const summary = summaryOf(bytes);
  const series = seriesOf(bytes);
  const byTitle = Object.fromEntries(series.map((s) => [s.title, s]));
  const live = (title) => byTitle[title].occurrences.filter((o) => !o.cancelled);

  it("groups every occurrence into six series", () => {
    expect(series.map((s) => s.title).sort()).toEqual(
      ["Client check-in", "Daily standup", "Design review", "Focus time", "Vendor call", "Weekly sync 🚀"].sort(),
    );
  });

  it("expands RRULE with COUNT", () => {
    expect(live("Weekly sync 🚀")).toHaveLength(10);
  });

  it("expands RRULE with UNTIL, including the last day", () => {
    expect(live("Design review")).toHaveLength(13);
  });

  it("expands a weekday standup, skips EXDATEs and applies overrides", () => {
    const standup = byTitle["Daily standup"].occurrences;
    expect(standup.filter((o) => o.kind === "timed" && !o.cancelled)).toHaveLength(258);
    expect(standup.filter((o) => o.cancelled)).toHaveLength(3);
    const moved = standup.find((o) => o.title === "Daily standup (moved)");
    expect(moved.hours).toBe(1);
  });

  it("adds RDATE occurrences", () => {
    expect(live("Client check-in").map((o) => o.month)).toEqual([1, 2, 3, 6]);
  });

  it("puts meeting hours in the right months", () => {
    expect(column(summary, "meetingHours")).toEqual([15.5, 16, 16.75, 6.25, 5, 5.5, 6.75, 5.25, 5.5, 5.5, 5.25, 5.5]);
  });

  it("counts cancelled meetings from STATUS:CANCELLED and EXDATE in the right months", () => {
    expect(column(summary, "cancelled")).toEqual([0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1]);
  });

  it("sums the year from the months", () => {
    expect(yearTotals(summary)).toEqual({ meetingHours: 98.75, focusHours: 3, cancelled: 4, travelDays: 0, deploys: 0 });
  });

  it("lists series by hours with stable ids", () => {
    expect(summary.series.map((s) => [s.id, s.label, s.category, s.totalHours])).toEqual([
      ["s1", "Daily standup", "meeting", 65.25],
      ["s2", "Design review", "meeting", 19.5],
      ["s3", "Weekly sync 🚀", "meeting", 10],
      ["s4", "Client check-in", "meeting", 4],
      ["s5", "Focus time", "focus", 3],
    ]);
  });

  it("keeps per-month series hours that add up to the series total", () => {
    summary.series.forEach((s) => {
      const perMonth = summary.months.flatMap((m) => m.series.filter((x) => x.id === s.id).map((x) => x.hours));
      expect(perMonth.reduce((a, b) => a + b, 0)).toBeCloseTo(s.totalHours, 6);
    });
  });
});
