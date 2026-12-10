import { describe, it, expect } from "vitest";
import { fixtureBytes, summaryOf, column } from "./helpers.js";

describe("all-day and multi-day events (FR-CAL-004)", () => {
  const summary = summaryOf(fixtureBytes("allday.ics"));

  it("turns multi-day all-day events into travel days, split across months", () => {
    expect(column(summary, "travelDays")).toEqual([0, 0, 2, 2, 0, 0, 0, 5, 0, 0, 0, 0]);
  });

  it("never counts all-day events as meeting hours", () => {
    expect(column(summary, "meetingHours")).toEqual([0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0]);
  });

  it("does not count a single-day all-day birthday as travel", () => {
    expect(summary.months[4].travelDays).toBe(0);
  });
});
