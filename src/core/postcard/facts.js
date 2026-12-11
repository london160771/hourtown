import { MONTHS_SHORT } from "../months.js";
import { displayHours } from "../format.js";
import { statsThrough, headlineInsight } from "../summary/selectors.js";

function sourceOf(summary) {
  if (summary.sample) return "sample";
  return summary.sortedBy === "ai" ? "ai" : "rules";
}

function busiestLabel(summary, month) {
  const insight = headlineInsight({ ...summary, months: summary.months.slice(0, month + 1) });
  return insight ? MONTHS_SHORT[insight.month] : "—";
}

export function postcardFacts(summary, month) {
  const stats = statsThrough(summary, month);
  const tiles = [
    { value: displayHours(stats.meetingHours).toLocaleString("en-US"), label: "h meetings" },
    { value: displayHours(stats.focusHours).toLocaleString("en-US"), label: "h focus" },
    { value: stats.cancelled.toLocaleString("en-US"), label: "cancelled" },
    stats.deploys === null ? { value: busiestLabel(summary, month), label: "busiest month" } : { value: stats.deploys.toLocaleString("en-US"), label: "deploys" },
  ];
  return {
    title: `My ${summary.year} in Hourtown`,
    through: `Through ${MONTHS_SHORT[month]} ${summary.year}`,
    tiles,
    source: sourceOf(summary),
  };
}
