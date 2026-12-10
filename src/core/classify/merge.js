import { CATEGORIES } from "../config.js";
import { MAX_AI_TITLES, MAX_AI_TITLE_CHARS } from "./limits.js";

function weight(series) {
  return series.occurrences.reduce((sum, o) => (o.cancelled ? sum : sum + o.hours + o.days.length), 0);
}

export function aiTitle(title) {
  return String(title || "").replace(/\s+/g, " ").trim().slice(0, MAX_AI_TITLE_CHARS);
}

export function titlesForAi(seriesList, classes) {
  const sure = new Map(classes.map((c) => [c.key, c.sure]));
  const ranked = [...seriesList].sort((a, b) => weight(b) - weight(a) || a.key.localeCompare(b.key));
  const unclear = ranked.filter((s) => !sure.get(s.key));
  const clear = ranked.filter((s) => sure.get(s.key));
  const titles = [];
  for (const series of [...unclear, ...clear]) {
    const title = aiTitle(series.title);
    if (title && !titles.includes(title)) titles.push(title);
    if (titles.length === MAX_AI_TITLES) break;
  }
  return titles;
}

export function applyAiItems(seriesList, classes, items) {
  const byTitle = new Map(items.filter((i) => CATEGORIES.includes(i.category)).map((i) => [i.title, i]));
  const titleOf = new Map(seriesList.map((s) => [s.key, aiTitle(s.title)]));
  return classes.map((c) => {
    const answer = byTitle.get(titleOf.get(c.key));
    if (!answer) return c;
    return { ...c, label: answer.label, category: c.sure ? c.category : answer.category };
  });
}
