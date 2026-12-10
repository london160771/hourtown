import { roundHours } from "./build.js";
import { MONTHS_FULL } from "../months.js";

const sumTo = (values, month) => values.slice(0, month + 1).reduce((a, b) => a + b, 0);

export function siteDeploysByMonth(summary, siteIndex) {
  return summary.netlify ? summary.netlify.sites[siteIndex].deploysByMonth : [];
}

export function cumulativeSiteDeploys(summary, siteIndex) {
  const months = siteDeploysByMonth(summary, siteIndex);
  return months.map((_, month) => sumTo(months, month));
}

export function deploysInMonth(summary, month) {
  if (!summary.netlify) return 0;
  return summary.netlify.sites.reduce((total, site) => total + site.deploysByMonth[month], 0);
}

export function statsThrough(summary, month) {
  const field = (name) => sumTo(summary.months.map((m) => m[name]), month);
  const deploys = summary.netlify ? sumTo(summary.months.map((_, k) => deploysInMonth(summary, k)), month) : null;
  return { meetingHours: roundHours(field("meetingHours")), focusHours: roundHours(field("focusHours")), cancelled: field("cancelled"), travelDays: field("travelDays"), deploys };
}

export function seriesHoursInMonth(summary, seriesId, month) {
  const entry = summary.months[month].series.find((s) => s.id === seriesId);
  return entry ? entry.hours : 0;
}

export function seriesById(summary, seriesId) {
  return summary.series.find((s) => s.id === seriesId);
}

export function headlineInsight(summary) {
  const hours = summary.months.map((m) => m.meetingHours);
  const busiest = hours.indexOf(Math.max(...hours));
  if (hours[busiest] === 0) return null;
  return {
    month: busiest,
    monthName: MONTHS_FULL[busiest],
    meetingHours: hours[busiest],
    deploys: summary.netlify ? deploysInMonth(summary, busiest) : null,
  };
}

export function monthRows(summary) {
  return summary.months.map((m, month) => ({
    month,
    monthName: MONTHS_FULL[month],
    meetingHours: m.meetingHours,
    focusHours: m.focusHours,
    cancelled: m.cancelled,
    travelDays: m.travelDays,
    deploys: summary.netlify ? deploysInMonth(summary, month) : null,
  }));
}
