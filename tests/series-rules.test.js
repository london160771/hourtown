import { describe, it, expect } from "vitest";
import { normalizeTitle, groupSeries } from "../src/core/calendar/series.js";
import { ruleCategory, safeLabel } from "../src/core/classify/rules.js";

const timed = (uid, title, recurring = false) => ({ uid, title, recurring, kind: "timed", year: 2026, month: 0, hours: 1, days: [], cancelled: false });

describe("series grouping (FR-CAL-002)", () => {
  it("normalizes case, spaces, emoji and digits", () => {
    expect(normalizeTitle("  🚀 Sprint 12   Planning ")).toBe("sprint planning");
  });

  it("joins one-off events with the same normalized title", () => {
    const groups = groupSeries([timed("a", "Lunch 1"), timed("b", "lunch 2"), timed("c", "Dentist")]);
    expect(groups.map((g) => g.occurrences.length).sort()).toEqual([1, 2]);
  });

  it("keeps a renamed occurrence in its recurring series", () => {
    const groups = groupSeries([timed("r", "Weekly sync", true), timed("r", "Weekly sync (moved)", true)]);
    expect(groups).toHaveLength(1);
  });

  it("makes 52 weekly occurrences one series", () => {
    const groups = groupSeries(Array.from({ length: 52 }, () => timed("w", "Weekly sync", true)));
    expect(groups).toHaveLength(1);
    expect(groups[0].occurrences).toHaveLength(52);
  });
});

describe("rule classifier (FR-AI-001 rules first)", () => {
  it.each([
    ["1:1 w/ Sam", "meeting"],
    ["Weekly sync", "meeting"],
    ["Deep work block", "focus"],
    ["Flight to Lagos", "travel"],
    ["OOO", "travel"],
    ["Dentist", "personal"],
    ["Quarterly planning", "meeting"],
    ["asdf", null],
  ])("sorts %s as %s", (title, category) => {
    expect(ruleCategory(title)).toBe(category);
  });

  it("does not match keywords inside other words", () => {
    expect(ruleCategory("Recall")).toBe(null);
  });

  it("trims long labels", () => {
    expect(safeLabel("x".repeat(60))).toHaveLength(40);
  });
});
