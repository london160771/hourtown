import { MONTHS_FULL } from "../months.js";
import { hoursText, countText, percentOf } from "../format.js";
import { seriesById, seriesHoursInMonth, cumulativeSiteDeploys } from "../summary/selectors.js";

const WORKDAY_HOURS = 8;

function towerCard(summary, item) {
  const hours = seriesHoursInMonth(summary, item.seriesId, item.month);
  const share = percentOf(hours, summary.months[item.month].meetingHours);
  const monthName = MONTHS_FULL[item.month];
  return {
    kicker: "Meeting tower",
    title: seriesById(summary, item.seriesId).label,
    big: hoursText(hours),
    sub: `in meetings during ${monthName}`,
    note: hours >= WORKDAY_HOURS ? `More than a full workday: ${share}% of the month's meetings.` : `${share}% of the month's meeting time.`,
  };
}

const HOUSE_KIND = { personal: "personal time", other: "everyday plans" };

function houseCard(summary, item) {
  const series = seriesById(summary, item.seriesId);
  return {
    kicker: "House",
    title: series.label,
    big: hoursText(seriesHoursInMonth(summary, item.seriesId, item.month)),
    sub: `of ${HOUSE_KIND[series.category]} in ${MONTHS_FULL[item.month]}`,
    note: "Plans that aren't meetings or focus blocks become houses.",
  };
}

function parkCard(summary, item) {
  return {
    kicker: "Focus park",
    title: "Protected focus time",
    big: hoursText(summary.months[item.month].focusHours),
    sub: `of focus blocks in ${MONTHS_FULL[item.month]}`,
    note: "More trees means more time to actually build.",
  };
}

function ruinsCard(summary, item) {
  return {
    kicker: "Ruins",
    title: "Cancelled meetings",
    big: String(summary.months[item.month].cancelled),
    sub: `meetings cancelled in ${MONTHS_FULL[item.month]}`,
    note: "Ruins mark time you got back.",
  };
}

function beachCard(summary, item) {
  return {
    kicker: "Holiday beach",
    title: "Time away",
    big: countText(summary.months[item.month].travelDays, "day", "days"),
    sub: `of trips and time off in ${MONTHS_FULL[item.month]}`,
    note: "Trips and holidays become beaches.",
  };
}

function siteCard(summary, item, month) {
  const deploys = cumulativeSiteDeploys(summary, item.siteIndex)[month];
  return {
    kicker: "Netlify site",
    title: summary.netlify.sites[item.siteIndex].name,
    big: countText(deploys, "deploy", "deploys"),
    sub: `shipped through ${MONTHS_FULL[month]}`,
    note: "The tower rises with every deploy.",
  };
}

const CARDS = { tower: towerCard, house: houseCard, park: parkCard, ruins: ruinsCard, beach: beachCard, site: siteCard };

export function cardFor(summary, item, month) {
  return CARDS[item.type](summary, item, month);
}
