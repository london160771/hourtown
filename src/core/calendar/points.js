import ICAL from "ical.js";
import { isKnownTimeZone, instantFromWallClock } from "../time/zone.js";

function hasResolvedZone(time) {
  const zone = time.zone;
  if (!zone) return false;
  if (zone === ICAL.Timezone.utcTimezone) return true;
  return zone !== ICAL.Timezone.localTimezone && zone.tzid !== "floating";
}

export function timeToInstant(time, fallbackTzid, viewerZone) {
  if (hasResolvedZone(time)) return new Date(time.toUnixTime() * 1000);
  const named = [time.timezone, fallbackTzid].find(isKnownTimeZone);
  const wall = { year: time.year, month: time.month - 1, day: time.day, hour: time.hour, minute: time.minute, second: time.second };
  return instantFromWallClock(wall, named || viewerZone);
}

export function dateToDay(time) {
  return { year: time.year, month: time.month - 1, day: time.day };
}

export function registerTimeZones(calendar) {
  calendar.getAllSubcomponents("vtimezone").forEach((component) => {
    const tzid = component.getFirstPropertyValue("tzid");
    if (tzid && !ICAL.TimezoneService.has(tzid)) {
      ICAL.TimezoneService.register(component);
    }
  });
}
