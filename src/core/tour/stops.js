import { layoutCity } from "../city/layout.js";
import { GRID } from "../city/config.js";
import { MONTHS_FULL } from "../months.js";
import { hoursText, countText } from "../format.js";
import { deploysInMonth, seriesById, seriesHoursInMonth, headlineInsight } from "../summary/selectors.js";

export const FINALE_TITLE = "The Mayor's report";
export const QUIET_LINE = "A quiet month on the calendar.";

function districtCenter(district) {
  return { x: district.x + GRID.districtSize / 2, z: district.z + GRID.districtSize / 2 };
}

function leadBuilding(items) {
  return items.find((item) => item.type === "tower") ?? items.find((item) => item.type === "house") ?? items[0] ?? null;
}

function monthFacts(summary, month, lead) {
  const data = summary.months[month];
  const facts = [];
  if (data.meetingHours > 0) facts.push(`${hoursText(data.meetingHours)} of meetings`);
  if (data.focusHours > 0) facts.push(`${hoursText(data.focusHours)} of focus`);
  if (data.cancelled > 0) facts.push(countText(data.cancelled, "cancelled meeting", "cancelled meetings"));
  if (data.travelDays > 0) facts.push(countText(data.travelDays, "day away", "days away"));
  const deploys = deploysInMonth(summary, month);
  if (deploys > 0) facts.push(countText(deploys, "deploy", "deploys"));
  if (lead?.type === "tower") facts.push(`tallest tower: ${seriesById(summary, lead.seriesId).label} (${hoursText(seriesHoursInMonth(summary, lead.seriesId, month))})`);
  return facts;
}

function sentence(facts) {
  if (facts.length === 0) return QUIET_LINE;
  const text = facts.join(", ");
  return `${text[0].toUpperCase()}${text.slice(1)}.`;
}

function finaleText(summary) {
  if (summary.report) return summary.report;
  const insight = headlineInsight(summary);
  return insight ? `Your busiest meeting month was ${insight.monthName} (${hoursText(insight.meetingHours)}).` : QUIET_LINE;
}

export function tourStops(summary) {
  const layout = layoutCity(summary);
  const months = layout.districts.map((district) => {
    const lead = leadBuilding(layout.items.filter((item) => item.month === district.month));
    return {
      month: district.month,
      title: MONTHS_FULL[district.month],
      text: sentence(monthFacts(summary, district.month, lead)),
      focus: lead ? { x: lead.x, z: lead.z } : districtCenter(district),
    };
  });
  const finale = { month: months.length - 1, title: FINALE_TITLE, text: finaleText(summary), focus: null, finale: true };
  return [...months, finale];
}
