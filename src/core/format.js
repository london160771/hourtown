const HALF = 2;

export function displayHours(hours) {
  return Math.round(hours * HALF) / HALF;
}

export function hoursText(hours) {
  return `${displayHours(hours).toLocaleString("en-US")} h`;
}

export function countText(count, one, many) {
  return `${count.toLocaleString("en-US")} ${count === 1 ? one : many}`;
}

export function percentOf(part, whole) {
  return whole > 0 ? Math.round((part / whole) * 100) : 0;
}
