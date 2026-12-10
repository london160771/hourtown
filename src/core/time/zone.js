const formatters = new Map();

function formatterFor(timeZone) {
  if (!formatters.has(timeZone)) {
    formatters.set(
      timeZone,
      new Intl.DateTimeFormat("en-US", {
        timeZone,
        hourCycle: "h23",
        year: "numeric",
        month: "numeric",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
      }),
    );
  }
  return formatters.get(timeZone);
}

export function viewerTimeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

export function isKnownTimeZone(timeZone) {
  if (!timeZone) return false;
  try {
    formatterFor(timeZone);
    return true;
  } catch {
    return false;
  }
}

export function wallClockIn(instant, timeZone) {
  const parts = Object.fromEntries(formatterFor(timeZone).formatToParts(instant).map((p) => [p.type, Number(p.value)]));
  return { year: parts.year, month: parts.month - 1, day: parts.day, hour: parts.hour, minute: parts.minute, second: parts.second };
}

function offsetMs(instant, timeZone) {
  const w = wallClockIn(instant, timeZone);
  return Date.UTC(w.year, w.month, w.day, w.hour, w.minute, w.second) - instant.getTime();
}

export function instantFromWallClock({ year, month, day, hour, minute, second }, timeZone) {
  const guess = Date.UTC(year, month, day, hour, minute, second);
  const first = guess - offsetMs(new Date(guess), timeZone);
  return new Date(guess - offsetMs(new Date(first), timeZone));
}

export function yearMonthOf(instant, timeZone) {
  const w = wallClockIn(instant, timeZone);
  return { year: w.year, month: w.month };
}
