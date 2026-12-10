import { seededRandom } from "./random.js";
import { SAMPLE_SEED, SAMPLE_YEAR, SAMPLE_CREATED_AT, MONTH_LOAD, SAMPLE_SERIES, SAMPLE_FOCUS_LABEL, SAMPLE_SITES, SAMPLE_TRAVEL_DAYS, SAMPLE_SHAPE as K } from "./config.js";
import { buildSummary } from "../summary/build.js";
import { FALLBACK_TEMPLATE, fillReport, reportValues } from "../report/template.js";

function sampleMonths(rnd) {
  return MONTH_LOAD.map((load) => ({
    meetings: SAMPLE_SERIES.map((s) => Math.round(s.base * load * (K.meetingSpread[0] + rnd() * K.meetingSpread[1]))),
    focus: Math.round(K.focusBase * (K.focusLoadPivot - load) + rnd() * K.focusNoise),
    cancelled: Math.round(load * K.cancelPerLoad + rnd() * K.cancelNoise),
    deploys: SAMPLE_SITES.map(() => Math.round((K.deployPivot - load) * (K.deploySpread[0] + rnd() * K.deploySpread[1]))),
  }));
}

function occurrence(uid, title, month, extra) {
  return { uid, title, recurring: true, kind: "timed", year: SAMPLE_YEAR, month, hours: 0, days: [], cancelled: false, ...extra };
}

function sampleSeriesList(months) {
  const meetingSeries = SAMPLE_SERIES.map((s, k) => ({
    key: `sample-${k}`,
    title: s.label,
    occurrences: months.map((m, month) => occurrence(`sample-${k}`, s.label, month, { hours: m.meetings[k] })),
  }));
  const focus = {
    key: "sample-focus",
    title: SAMPLE_FOCUS_LABEL,
    occurrences: months.map((m, month) => occurrence("sample-focus", SAMPLE_FOCUS_LABEL, month, { hours: m.focus })),
  };
  const ruins = {
    key: "sample-cancelled",
    title: "Cancelled",
    occurrences: months.flatMap((m, month) => Array.from({ length: m.cancelled }, () => occurrence("sample-cancelled", "Cancelled", month, { cancelled: true }))),
  };
  const trips = {
    key: "sample-trips",
    title: "Trips",
    occurrences: SAMPLE_TRAVEL_DAYS.flatMap((days, month) =>
      days ? [occurrence("sample-trips", "Trips", month, { kind: "span", days: Array.from({ length: days }, () => ({ year: SAMPLE_YEAR, month })) })] : [],
    ),
  };
  return [...meetingSeries, focus, ruins, trips];
}

function sampleClasses(seriesList) {
  const category = (key) => (key === "sample-focus" ? "focus" : key === "sample-trips" ? "travel" : "meeting");
  return seriesList.map((s) => ({ key: s.key, category: category(s.key), label: s.title }));
}

export function generateSample() {
  const months = sampleMonths(seededRandom(SAMPLE_SEED));
  const seriesList = sampleSeriesList(months);
  const netlify = { sites: SAMPLE_SITES.map((name, k) => ({ name, deploysByMonth: months.map((m) => m.deploys[k]) })) };
  const summary = buildSummary({ year: SAMPLE_YEAR, seriesList, classes: sampleClasses(seriesList), sortedBy: "rules", netlify, createdAt: SAMPLE_CREATED_AT, sample: true });
  return { ...summary, report: fillReport(FALLBACK_TEMPLATE, reportValues(summary)) };
}
