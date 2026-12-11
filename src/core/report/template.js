import { displayHours } from "../format.js";
import { MONTHS_FULL } from "../months.js";
import { yearTotals } from "../summary/totals.js";

export const FALLBACK_TEMPLATE =
  "In {year}, your town grew {meetingHours} hours of meeting towers and {focusHours} hours of focus parks. {busiestMonth} was the busiest month on the calendar, and {cancelled} meetings fell to ruins along the way.";

const PLACEHOLDER = /\{(\w+)\}/g;

export const REPORT_PLACEHOLDERS = ["year", "meetingHours", "focusHours", "cancelled", "travelDays", "deploys", "busiestMonth", "quietestMonth", "meetingSeries"];

export function busiestMeetingMonth(summary) {
  const hours = summary.months.map((m) => m.meetingHours);
  return hours.indexOf(Math.max(...hours));
}

export function quietestMeetingMonth(summary) {
  const hours = summary.months.map((m) => m.meetingHours);
  return hours.indexOf(Math.min(...hours));
}

export function reportValues(summary) {
  const totals = yearTotals(summary);
  return {
    year: summary.year,
    meetingHours: displayHours(totals.meetingHours),
    focusHours: displayHours(totals.focusHours),
    cancelled: totals.cancelled,
    travelDays: totals.travelDays,
    deploys: totals.deploys,
    busiestMonth: MONTHS_FULL[busiestMeetingMonth(summary)],
    quietestMonth: MONTHS_FULL[quietestMeetingMonth(summary)],
    meetingSeries: summary.series.filter((s) => s.category === "meeting").length,
  };
}

export function fillReport(template, values) {
  return template.replace(PLACEHOLDER, (match, key) => (key in values ? String(values[key]) : match));
}
