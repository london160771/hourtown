import ICAL from "ical.js";
import { MAX_OCCURRENCES_PER_EVENT, MAX_TIMED_EVENT_HOURS, MS_PER_HOUR, MS_PER_DAY } from "../config.js";
import { yearMonthOf, wallClockIn } from "../time/zone.js";
import { timeToInstant, dateToDay, registerTimeZones } from "./points.js";

const CANCELLED = "CANCELLED";

function isCancelled(component) {
  return String(component.getFirstPropertyValue("status") || "").toUpperCase() === CANCELLED;
}

function titleOf(component) {
  return String(component.getFirstPropertyValue("summary") || "").trim();
}

function daysBetween(startDay, endDayExclusive) {
  const days = [];
  const start = Date.UTC(startDay.year, startDay.month, startDay.day);
  const end = Math.max(start + MS_PER_DAY, Date.UTC(endDayExclusive.year, endDayExclusive.month, endDayExclusive.day));
  for (let t = start; t < end; t += MS_PER_DAY) {
    const d = new Date(t);
    days.push({ year: d.getUTCFullYear(), month: d.getUTCMonth() });
  }
  return days;
}

function localDaysTouched(start, end, viewerZone) {
  const days = new Map();
  for (let t = start.getTime(); t < end.getTime(); t += MS_PER_HOUR) {
    const w = wallClockIn(new Date(t), viewerZone);
    days.set(`${w.year}-${w.month}-${w.day}`, { year: w.year, month: w.month });
  }
  return [...days.values()];
}

function occurrenceRecord({ base, startTime, endTime, cancelled, ctx }) {
  if (startTime.isDate) {
    const startDay = dateToDay(startTime);
    const endDay = endTime ? dateToDay(endTime) : startDay;
    const days = daysBetween(startDay, endDay);
    return { ...base, kind: "span", year: startDay.year, month: startDay.month, hours: 0, days, cancelled };
  }
  const start = timeToInstant(startTime, ctx.tzid, ctx.viewerZone);
  const end = endTime ? timeToInstant(endTime, ctx.tzid, ctx.viewerZone) : start;
  const hours = Math.max(0, (end - start) / MS_PER_HOUR);
  const { year, month } = yearMonthOf(start, ctx.viewerZone);
  if (hours > MAX_TIMED_EVENT_HOURS) {
    return { ...base, kind: "span", year, month, hours: 0, days: localDaysTouched(start, end, ctx.viewerZone), cancelled };
  }
  return { ...base, kind: "timed", year, month, hours, days: [], cancelled };
}

function pointOf(time, ctx) {
  if (time.isDate) return dateToDay(time);
  return yearMonthOf(timeToInstant(time, ctx.tzid, ctx.viewerZone), ctx.viewerZone);
}

function exdateRecords(event, base, ctx) {
  const records = [];
  event.component.getAllProperties("exdate").forEach((prop) => {
    prop.getValues().forEach((time) => {
      const point = pointOf(time, ctx);
      if (point.year >= ctx.window.startYear && point.year <= ctx.window.endYear) {
        records.push({ ...base, kind: "removed", year: point.year, month: point.month, hours: 0, days: [], cancelled: true });
      }
    });
  });
  return records;
}

function expandRecurring(event, base, ctx) {
  const records = exdateRecords(event, base, ctx);
  const iterator = event.iterator();
  for (let count = 0, next = iterator.next(); next && count < MAX_OCCURRENCES_PER_EVENT; count += 1, next = iterator.next()) {
    if (pointOf(next, ctx).year > ctx.window.endYear) break;
    const details = event.getOccurrenceDetails(next);
    const item = details.item.component;
    const cancelled = isCancelled(event.component) || isCancelled(item);
    const record = occurrenceRecord({ base: { ...base, title: titleOf(item) || base.title }, startTime: details.startDate, endTime: details.endDate, cancelled, ctx });
    if (record.year >= ctx.window.startYear) records.push(record);
  }
  return records;
}

function expandSingle(event, base, ctx) {
  const record = occurrenceRecord({ base, startTime: event.startDate, endTime: event.endDate, cancelled: isCancelled(event.component), ctx });
  return record.year >= ctx.window.startYear && record.year <= ctx.window.endYear ? [record] : [];
}

function eventsByUid(calendar) {
  const groups = new Map();
  calendar.getAllSubcomponents("vevent").forEach((component, index) => {
    const uid = component.getFirstPropertyValue("uid") || `no-uid-${index}`;
    if (!groups.has(uid)) groups.set(uid, { masters: [], exceptions: [] });
    const group = groups.get(uid);
    (component.hasProperty("recurrence-id") ? group.exceptions : group.masters).push(component);
  });
  return groups;
}

function expandGroup(uid, group, ctx) {
  if (group.masters.length === 0) {
    return group.exceptions.flatMap((component) => expandSingle(new ICAL.Event(component), { uid, title: titleOf(component), recurring: false }, ctx));
  }
  return group.masters.flatMap((component) => {
    const event = new ICAL.Event(component, { exceptions: group.exceptions, strictExceptions: true });
    const tzid = component.getFirstProperty("dtstart")?.getParameter("tzid");
    const groupCtx = { ...ctx, tzid };
    const base = { uid, title: titleOf(component), recurring: event.isRecurring() };
    return event.isRecurring() ? expandRecurring(event, base, groupCtx) : expandSingle(event, base, groupCtx);
  });
}

export function expandCalendarText(text, ctx) {
  const calendar = new ICAL.Component(ICAL.parse(text));
  registerTimeZones(calendar);
  const results = [];
  eventsByUid(calendar).forEach((group, uid) => {
    results.push(...expandGroup(uid, group, ctx));
  });
  return results;
}
