import { describe, it, expect } from "vitest";
import { titlesForAi, applyAiItems, aiTitle } from "../src/core/classify/merge.js";
import { fillReport, reportValues, FALLBACK_TEMPLATE } from "../src/core/report/template.js";
import sample from "../src/data/sample-city.json";
import { reportMessage } from "../netlify/lib/ai/prompts.mjs";

function series(key, title, hours) {
  return { key, title, occurrences: [{ hours, days: [], cancelled: false }] };
}

describe("AI merge (PRD FR-AI-001, INV-2)", () => {
  const list = [series("a", "Weekly sync", 50), series("b", "Thing", 5), series("c", "Gym with Jane", 20)];
  const classes = [
    { key: "a", category: "meeting", label: "Weekly sync", sure: true },
    { key: "b", category: "other", label: "Thing", sure: false },
    { key: "c", category: "personal", label: "Gym", sure: true },
  ];

  it("sends unclear titles first, then clear ones by weight", () => {
    expect(titlesForAi(list, classes)).toEqual(["Thing", "Weekly sync", "Gym with Jane"]);
  });

  it("never sends more than 80 titles of at most 80 chars", () => {
    const many = Array.from({ length: 120 }, (_, i) => series(`k${i}`, `Title ${i} ${"x".repeat(100)}`, i));
    const titles = titlesForAi(many, many.map((s) => ({ key: s.key, sure: false })));
    expect(titles).toHaveLength(80);
    expect(titles.every((t) => t.length <= 80)).toBe(true);
    expect(aiTitle("  a   b ")).toBe("a b");
  });

  it("keeps sure rule categories, takes AI categories for unclear ones and AI labels for all", () => {
    const items = [
      { title: "Weekly sync", category: "focus", label: "Team sync" },
      { title: "Thing", category: "focus", label: "Focus block" },
      { title: "Gym with Jane", category: "personal", label: "Gym" },
    ];
    const merged = applyAiItems(list, classes, items);
    expect(merged[0]).toMatchObject({ category: "meeting", label: "Team sync" });
    expect(merged[1]).toMatchObject({ category: "focus", label: "Focus block" });
    expect(merged[2]).toMatchObject({ category: "personal", label: "Gym" });
  });

  it("keeps rule results when the AI returns nothing", () => {
    expect(applyAiItems(list, classes, [])).toEqual(classes);
  });

  it("never shows month names to the model", () => {
    expect(reportMessage({ busiestMonth: "October", meetingHours: 3 })).not.toContain("October");
  });

  it("fills every number in the report from the summary", () => {
    const text = fillReport(FALLBACK_TEMPLATE, reportValues(sample));
    expect(text).not.toMatch(/\{\w+\}/);
    const numbers = text.match(/\d+/g).map(Number);
    const allowed = Object.values(reportValues(sample)).filter((v) => typeof v === "number");
    expect(numbers.every((n) => allowed.includes(n))).toBe(true);
  });
});
