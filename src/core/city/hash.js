const FNV_OFFSET = 2166136261;
const FNV_PRIME = 16777619;
const SEED_RANGE = 2147483646;

export function seedFromText(text) {
  let hash = FNV_OFFSET;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, FNV_PRIME) >>> 0;
  }
  return (hash % SEED_RANGE) + 1;
}

export function summarySeed(summary) {
  const parts = [summary.year, ...summary.series.map((s) => `${s.id}:${s.totalHours}`), ...summary.months.map((m) => `${m.meetingHours}/${m.focusHours}/${m.cancelled}/${m.travelDays}`)];
  return seedFromText(parts.join("|"));
}
