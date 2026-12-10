import { describe, it, expect } from "vitest";
import { fixtureBytes, summaryOf, seriesOf, column } from "./helpers.js";

const bytes = fixtureBytes("timezones.ics");

describe("time zones (FR-TZ-001, INV-6)", () => {
  it("uses month boundaries of a UTC viewer", () => {
    expect(column(summaryOf(bytes, { viewerZone: "UTC" }), "meetingHours")).toEqual([1, 0, 3, 1, 0, 1, 0, 0, 0, 0, 0, 0]);
  });

  it("uses month boundaries of a Lagos viewer", () => {
    expect(column(summaryOf(bytes, { viewerZone: "Africa/Lagos" }), "meetingHours")).toEqual([0, 1, 3, 1, 0, 0, 1, 0, 0, 0, 0, 0]);
  });

  it("uses month boundaries of a Los Angeles viewer", () => {
    expect(column(summaryOf(bytes, { viewerZone: "America/Los_Angeles" }), "meetingHours")).toEqual([1, 0, 4, 0, 0, 1, 0, 0, 0, 0, 0, 0]);
  });

  it("keeps a weekly meeting one hour long across the DST change", () => {
    const planning = seriesOf(bytes).find((s) => s.title === "Planning");
    expect(planning.occurrences.map((o) => o.hours)).toEqual([1, 1, 1]);
  });
});

describe("calendars without VTIMEZONE blocks", () => {
  const loose = fixtureBytes("no-vtimezone.ics");

  it("reads a known TZID without a VTIMEZONE using the zone's real offset", () => {
    expect(column(summaryOf(loose, { viewerZone: "UTC" }), "meetingHours")[4]).toBe(1);
  });

  it("reads floating times in the viewer's own zone", () => {
    expect(column(summaryOf(loose, { viewerZone: "America/Los_Angeles" }), "meetingHours")[7]).toBe(1);
    expect(column(summaryOf(loose, { viewerZone: "Africa/Lagos" }), "meetingHours")[7]).toBe(1);
  });
});
