import { describe, it, expect } from "vitest";
import { cleanTitles, cleanStats, validateClassification, validateReportTemplate, InvalidAiOutput } from "../netlify/lib/ai/validate.mjs";
import { FALLBACK_TEMPLATE } from "../src/core/report/template.js";

describe("AI output validation (PRD FR-AI-001, FR-AI-002)", () => {
  const titles = ["Weekly sync", "Deep work"];

  it("accepts a valid classification and trims labels", () => {
    const items = validateClassification({ items: [{ title: "Weekly sync", category: "meeting", label: "  Weekly   sync " }] }, titles);
    expect(items).toEqual([{ title: "Weekly sync", category: "meeting", label: "Weekly sync" }]);
  });

  it("rejects bad shapes, unknown titles, unknown categories and long labels", () => {
    expect(() => validateClassification(null, titles)).toThrow(InvalidAiOutput);
    expect(() => validateClassification({ items: [{ title: "Other", category: "meeting", label: "x" }] }, titles)).toThrow(InvalidAiOutput);
    expect(() => validateClassification({ items: [{ title: "Deep work", category: "party", label: "x" }] }, titles)).toThrow(InvalidAiOutput);
    expect(() => validateClassification({ items: [{ title: "Deep work", category: "focus", label: "x".repeat(41) }] }, titles)).toThrow(InvalidAiOutput);
    expect(() => validateClassification({ items: [{ title: "Deep work", category: "focus", label: " " }] }, titles)).toThrow(InvalidAiOutput);
  });

  it("accepts the fallback template", () => {
    expect(validateReportTemplate({ template: FALLBACK_TEMPLATE })).toBe(FALLBACK_TEMPLATE);
  });

  it("rejects digits outside placeholders, unknown placeholders and long text", () => {
    expect(() => validateReportTemplate({ template: "You had 300 hours of {meetingHours}." })).toThrow(InvalidAiOutput);
    expect(() => validateReportTemplate({ template: "You had {secretNumber} meetings." })).toThrow(InvalidAiOutput);
    expect(() => validateReportTemplate({ template: "word ".repeat(91) })).toThrow(InvalidAiOutput);
    expect(() => validateReportTemplate({})).toThrow(InvalidAiOutput);
    expect(() => validateReportTemplate({ template: "October bustled brightest, with {meetingHours} hours." })).toThrow(InvalidAiOutput);
  });

  it("limits titles to 80 strings of at most 80 chars and removes duplicates", () => {
    expect(cleanTitles({ titles: [" a ", "a", "b"] })).toEqual(["a", "b"]);
    expect(cleanTitles({ titles: Array.from({ length: 81 }, (_, i) => `t${i}`) })).toBeNull();
    expect(cleanTitles({ titles: ["x".repeat(81)] })).toBeNull();
    expect(cleanTitles({ titles: [5] })).toBeNull();
    expect(cleanTitles({})).toBeNull();
  });

  it("only lets allowlisted, well-typed stats through", () => {
    expect(cleanStats({ stats: { meetingHours: 10, busiestMonth: "May" } })).toEqual({ meetingHours: 10, busiestMonth: "May" });
    expect(cleanStats({ stats: { meetingHours: -1 } })).toBeNull();
    expect(cleanStats({ stats: { rawCalendar: "BEGIN:VCALENDAR" } })).toBeNull();
    expect(cleanStats({ stats: [] })).toBeNull();
  });
});
