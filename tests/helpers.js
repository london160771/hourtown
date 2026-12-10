import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { readCalendar, summaryWithRules, seriesForYear } from "../src/core/pipeline.js";

export const CREATED_AT = "2026-12-10T00:00:00.000Z";

export function fixtureBytes(name) {
  return new Uint8Array(readFileSync(fileURLToPath(new URL(`./fixtures/${name}`, import.meta.url))));
}

export function fixtureText(name) {
  return readFileSync(fileURLToPath(new URL(`./fixtures/${name}`, import.meta.url)), "utf8");
}

export function summaryOf(bytes, { viewerZone = "UTC", year = 2026 } = {}) {
  const { occurrences } = readCalendar(bytes, { viewerZone });
  return summaryWithRules({ occurrences, year, createdAt: CREATED_AT });
}

export function seriesOf(bytes, { viewerZone = "UTC", year = 2026 } = {}) {
  const { occurrences } = readCalendar(bytes, { viewerZone });
  return seriesForYear(occurrences, year);
}

export const column = (summary, field) => summary.months.map((m) => m[field]);
