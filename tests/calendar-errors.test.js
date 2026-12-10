import { describe, it, expect } from "vitest";
import { zipSync, strToU8 } from "fflate";
import { readCalendar } from "../src/core/pipeline.js";
import { MAX_FILE_BYTES } from "../src/core/config.js";

const PNG_HEADER = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

describe("file errors (FR-UP-001, failure lab 1)", () => {
  it("rejects files over 15 MB with file_too_large", () => {
    const big = new Uint8Array(MAX_FILE_BYTES + 1);
    expect(() => readCalendar(big)).toThrow(expect.objectContaining({ code: "file_too_large", retryable: false }));
  });

  it("rejects a PNG with not_a_calendar", () => {
    expect(() => readCalendar(new Uint8Array(PNG_HEADER))).toThrow(expect.objectContaining({ code: "not_a_calendar" }));
  });

  it("rejects a zip with no .ics inside", () => {
    const zip = zipSync({ "notes.txt": strToU8("hello") });
    expect(() => readCalendar(zip)).toThrow(expect.objectContaining({ code: "not_a_calendar" }));
  });

  it("rejects a broken calendar with not_a_calendar and a next action", () => {
    const broken = strToU8("BEGIN:VCALENDAR\nthis is not ical\n");
    expect(() => readCalendar(broken)).toThrow(expect.objectContaining({ code: "not_a_calendar", nextAction: "Show how-to-export help" }));
  });
});
