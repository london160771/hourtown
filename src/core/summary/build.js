import { MONTH_COUNT, MAX_SUMMARY_SERIES, HOURS_DECIMALS, SUMMARY_VERSION, TRAVEL_DAY_CATEGORIES } from "../config.js";

const SCALE = 10 ** HOURS_DECIMALS;

export function roundHours(hours) {
  return Math.round(hours * SCALE) / SCALE;
}

function emptyMonths() {
  return Array.from({ length: MONTH_COUNT }, () => ({ meetingHours: 0, focusHours: 0, cancelled: 0, travelDays: 0, series: [] }));
}

function countsAsTravel(occurrence, category) {
  if (category === "travel") return true;
  return occurrence.days.length > 1 && TRAVEL_DAY_CATEGORIES.includes(category);
}

function tallySeries(series, category, year, months) {
  const hoursByMonth = new Array(MONTH_COUNT).fill(0);
  series.occurrences.forEach((o) => {
    if (o.cancelled) {
      if (o.year === year) months[o.month].cancelled += 1;
      return;
    }
    if (o.kind === "timed" && o.year === year) {
      hoursByMonth[o.month] += o.hours;
      if (category === "meeting") months[o.month].meetingHours += o.hours;
      if (category === "focus") months[o.month].focusHours += o.hours;
    }
    if (o.kind === "span" && countsAsTravel(o, category)) {
      o.days.filter((day) => day.year === year).forEach((day) => {
        months[day.month].travelDays += 1;
      });
    }
  });
  return hoursByMonth;
}

function rankSeries(entries) {
  return [...entries].sort(
    (a, b) => b.totalHours - a.totalHours || a.label.localeCompare(b.label) || a.key.localeCompare(b.key),
  );
}

export function buildSummary({ year, seriesList, classes, sortedBy, netlify = null, report = "", reportBy = "template", createdAt, sample = false }) {
  const months = emptyMonths();
  const classByKey = new Map(classes.map((c) => [c.key, c]));
  const entries = seriesList.map((series) => {
    const { category, label } = classByKey.get(series.key);
    const hoursByMonth = tallySeries(series, category, year, months);
    const totalHours = hoursByMonth.reduce((sum, h) => sum + h, 0);
    return { key: series.key, label, category, totalHours, hoursByMonth };
  });
  const kept = rankSeries(entries.filter((e) => e.totalHours > 0)).slice(0, MAX_SUMMARY_SERIES);
  const series = kept.map((e, index) => ({ id: `s${index + 1}`, label: e.label, category: e.category, totalHours: roundHours(e.totalHours) }));
  kept.forEach((e, index) => {
    e.hoursByMonth.forEach((hours, month) => {
      if (hours > 0) months[month].series.push({ id: `s${index + 1}`, hours: roundHours(hours) });
    });
  });
  return {
    v: SUMMARY_VERSION,
    year,
    sample,
    sortedBy,
    months: months.map((m) => ({ ...m, meetingHours: roundHours(m.meetingHours), focusHours: roundHours(m.focusHours) })),
    series,
    netlify,
    report,
    reportBy,
    createdAt,
  };
}
