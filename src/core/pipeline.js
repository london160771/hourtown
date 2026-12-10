import { HourtownError } from "./errors.js";
import { occurrencesFromBytes, yearsWithEvents, occurrencesInYear, pickYear } from "./calendar/parse.js";
import { groupSeries } from "./calendar/series.js";
import { classifyWithRules } from "./classify/rules.js";
import { titlesForAi, applyAiItems } from "./classify/merge.js";
import { buildSummary } from "./summary/build.js";

export function readCalendar(bytes, options) {
  const occurrences = occurrencesFromBytes(bytes, options);
  const years = yearsWithEvents(occurrences);
  return { occurrences, years, defaultYear: pickYear(years) };
}

export function seriesForYear(occurrences, year) {
  const inYear = occurrencesInYear(occurrences, year);
  if (!inYear.some((o) => !o.cancelled)) {
    throw new HourtownError("no_events_2026", { year });
  }
  return groupSeries(inYear);
}

export function prepareYear(occurrences, year) {
  const seriesList = seriesForYear(occurrences, year);
  const classes = classifyWithRules(seriesList);
  return { year, seriesList, classes, titles: titlesForAi(seriesList, classes) };
}

export function summaryFromPrepared(prepared, { aiItems = null, createdAt }) {
  const classes = aiItems ? applyAiItems(prepared.seriesList, prepared.classes, aiItems) : prepared.classes;
  return buildSummary({ year: prepared.year, seriesList: prepared.seriesList, classes, sortedBy: aiItems ? "ai" : "rules", createdAt });
}

export function summaryWithRules({ occurrences, year, createdAt }) {
  return summaryFromPrepared(prepareYear(occurrences, year), { createdAt });
}
