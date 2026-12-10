import { REVIEW_YEAR, YEARS_BACK, YEARS_AHEAD } from "../config.js";
import { HourtownError } from "../errors.js";
import { viewerTimeZone } from "../time/zone.js";
import { readCalendarBytes } from "./readFile.js";
import { expandCalendarText } from "./expand.js";

export function defaultWindow(reviewYear = REVIEW_YEAR) {
  return { startYear: reviewYear - YEARS_BACK, endYear: reviewYear + YEARS_AHEAD };
}

function expandSafely(text, ctx) {
  try {
    return expandCalendarText(text, ctx);
  } catch (cause) {
    throw new HourtownError("not_a_calendar", { reason: "unreadable_calendar", cause: String(cause) });
  }
}

export function occurrencesFromTexts(texts, { viewerZone = viewerTimeZone(), window = defaultWindow() } = {}) {
  const ctx = { viewerZone, window };
  return texts.flatMap((text) => expandSafely(text, ctx));
}

export function occurrencesFromBytes(bytes, options) {
  return occurrencesFromTexts(readCalendarBytes(bytes), options);
}

function yearsOfOccurrence(occurrence) {
  if (occurrence.kind === "span") return occurrence.days.map((day) => day.year);
  return [occurrence.year];
}

export function yearsWithEvents(occurrences) {
  const years = new Set(occurrences.filter((o) => !o.cancelled).flatMap(yearsOfOccurrence));
  return [...years].sort((a, b) => a - b);
}

export function occurrencesInYear(occurrences, year) {
  return occurrences.filter((o) => (o.kind === "span" ? o.days.some((day) => day.year === year) : o.year === year));
}

export function pickYear(years, preferred = REVIEW_YEAR) {
  if (years.includes(preferred)) return preferred;
  return years.length ? years[years.length - 1] : null;
}
