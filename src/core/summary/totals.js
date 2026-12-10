import { roundHours } from "./build.js";

export function yearTotals(summary) {
  const sum = (field) => summary.months.reduce((total, m) => total + m[field], 0);
  const deploys = summary.netlify ? summary.netlify.sites.reduce((total, site) => total + site.deploysByMonth.reduce((a, b) => a + b, 0), 0) : 0;
  return {
    meetingHours: roundHours(sum("meetingHours")),
    focusHours: roundHours(sum("focusHours")),
    cancelled: sum("cancelled"),
    travelDays: sum("travelDays"),
    deploys,
  };
}
