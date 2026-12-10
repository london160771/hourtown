import { CATEGORIES, MAX_LABEL_CHARS, MAX_SUMMARY_SERIES, MONTH_COUNT, SUMMARY_LIMITS as L, SUMMARY_VERSION } from "../config.js";

const SUMMARY_KEYS = ["v", "year", "sample", "sortedBy", "months", "series", "netlify", "report", "reportBy", "createdAt"];
const MONTH_KEYS = ["meetingHours", "focusHours", "cancelled", "travelDays", "series"];
const SERIES_KEYS = ["id", "label", "category", "totalHours"];
const SERIES_ID = /^s\d{1,2}$/;

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const hasExactKeys = (value, keys) => isObject(value) && Object.keys(value).length === keys.length && keys.every((k) => Object.hasOwn(value, k));
const isAmount = (value, max) => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= max;
const isCount = (value, max) => Number.isInteger(value) && value >= 0 && value <= max;
const isText = (value, max) => typeof value === "string" && value.length <= max;

function validSeries(series) {
  if (!Array.isArray(series) || series.length > MAX_SUMMARY_SERIES) return false;
  const ids = new Set(series.map((s) => s?.id));
  if (ids.size !== series.length) return false;
  return series.every(
    (s) =>
      hasExactKeys(s, SERIES_KEYS) &&
      SERIES_ID.test(s.id) &&
      isText(s.label, MAX_LABEL_CHARS) &&
      s.label.trim().length > 0 &&
      CATEGORIES.includes(s.category) &&
      isAmount(s.totalHours, L.maxSeriesHours),
  );
}

function validMonth(month, seriesIds) {
  return (
    hasExactKeys(month, MONTH_KEYS) &&
    isAmount(month.meetingHours, L.maxMonthHours) &&
    isAmount(month.focusHours, L.maxMonthHours) &&
    isCount(month.cancelled, L.maxMonthCancelled) &&
    isCount(month.travelDays, L.maxMonthDays) &&
    Array.isArray(month.series) &&
    month.series.length <= MAX_SUMMARY_SERIES &&
    month.series.every((entry) => hasExactKeys(entry, ["id", "hours"]) && seriesIds.has(entry.id) && isAmount(entry.hours, L.maxMonthHours))
  );
}

function validNetlify(netlify) {
  if (netlify === null) return true;
  if (!hasExactKeys(netlify, ["sites"]) || !Array.isArray(netlify.sites) || netlify.sites.length > L.maxSites) return false;
  return netlify.sites.every(
    (site) =>
      hasExactKeys(site, ["name", "deploysByMonth"]) &&
      isText(site.name, L.maxSiteNameChars) &&
      Array.isArray(site.deploysByMonth) &&
      site.deploysByMonth.length === MONTH_COUNT &&
      site.deploysByMonth.every((n) => isCount(n, L.maxMonthDeploys)),
  );
}

export function isValidSummary(summary) {
  if (!hasExactKeys(summary, SUMMARY_KEYS)) return false;
  if (summary.v !== SUMMARY_VERSION || summary.sample !== false) return false;
  if (!Number.isInteger(summary.year) || summary.year < L.minYear || summary.year > L.maxYear) return false;
  if (!["ai", "rules"].includes(summary.sortedBy) || !["ai", "template"].includes(summary.reportBy)) return false;
  if (!isText(summary.report, L.maxReportChars) || !isText(summary.createdAt, L.maxCreatedAtChars)) return false;
  if (Number.isNaN(Date.parse(summary.createdAt))) return false;
  if (!validSeries(summary.series)) return false;
  const seriesIds = new Set(summary.series.map((s) => s.id));
  if (!Array.isArray(summary.months) || summary.months.length !== MONTH_COUNT) return false;
  return summary.months.every((month) => validMonth(month, seriesIds)) && validNetlify(summary.netlify);
}
