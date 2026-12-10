import { describe, it, expect } from "vitest";
import { zipSync, strToU8 } from "fflate";
import { fixtureBytes, fixtureText, summaryOf, seriesOf, column } from "./helpers.js";
import { readCalendar } from "../src/core/pipeline.js";
import { yearTotals } from "../src/core/summary/totals.js";

describe("year picker data (FR-YEAR-001)", () => {
  const bytes = fixtureBytes("years.ics");

  it("lists only the years that have events, defaulting to 2026", () => {
    const { years, defaultYear } = readCalendar(bytes, { viewerZone: "UTC" });
    expect(years).toEqual([2025, 2026, 2027]);
    expect(defaultYear).toBe(2026);
  });

  it("excludes 2025 and 2027 events from 2026 and bounds an endless daily rule", () => {
    const summary = summaryOf(bytes);
    expect(yearTotals(summary)).toMatchObject({ meetingHours: 4, focusHours: 180.5 });
    expect(column(summary, "meetingHours")[0]).toBe(4);
  });

  it("can build 2025 from the same file", () => {
    const summary = summaryOf(bytes, { year: 2025 });
    expect(summary.year).toBe(2025);
    expect(yearTotals(summary).meetingHours).toBe(7);
  });

  it("defaults to the latest year when 2026 has no events", () => {
    const { years, defaultYear } = readCalendar(fixtureBytes("no-2026.ics"), { viewerZone: "UTC" });
    expect(years).toEqual([2024]);
    expect(defaultYear).toBe(2024);
  });

  it("throws no_events_2026 when the chosen year is empty", () => {
    expect(() => seriesOf(fixtureBytes("no-2026.ics"))).toThrow(expect.objectContaining({ code: "no_events_2026", retryable: false }));
  });
});

describe("Google-style zip (FR-UP-002)", () => {
  const zip = zipSync({
    "Takeout/Calendar/Work.ics": strToU8(fixtureText("google-work.ics")),
    "Takeout/Calendar/Personal.ics": strToU8(fixtureText("google-personal.ics")),
    "Takeout/Calendar/readme.txt": strToU8("not a calendar"),
  });

  it("merges both calendars into one city", () => {
    const series = seriesOf(zip);
    expect(series.map((s) => s.title).sort()).toEqual(["1:1 with manager", "Gym"]);
    const summary = summaryOf(zip);
    expect(column(summary, "meetingHours").slice(0, 2)).toEqual([3, 1]);
    expect(summary.series.find((s) => s.category === "personal").totalHours).toBe(2);
  });
});
