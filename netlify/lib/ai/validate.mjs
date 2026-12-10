import { CATEGORIES } from "../../../src/core/config.js";
import { MAX_LABEL_CHARS, MAX_REPORT_WORDS } from "../config.mjs";
import { MAX_AI_TITLES as MAX_TITLES, MAX_AI_TITLE_CHARS as MAX_TITLE_CHARS } from "../../../src/core/classify/limits.js";
import { REPORT_PLACEHOLDERS } from "../../../src/core/report/template.js";
import { MONTHS_FULL } from "../../../src/core/months.js";

export class InvalidAiOutput extends Error {
  constructor(message) {
    super(message);
    this.name = "InvalidAiOutput";
  }
}

export function cleanTitles(input) {
  if (!input || !Array.isArray(input.titles)) return null;
  const titles = input.titles;
  if (titles.length > MAX_TITLES) return null;
  if (!titles.every((t) => typeof t === "string" && t.length <= MAX_TITLE_CHARS)) return null;
  return [...new Set(titles.map((t) => t.trim()).filter(Boolean))];
}

export function validateClassification(raw, titles) {
  if (!raw || !Array.isArray(raw.items)) throw new InvalidAiOutput("items missing");
  const known = new Set(titles);
  const items = raw.items.map((item) => {
    if (!item || !known.has(item.title)) throw new InvalidAiOutput("unknown title");
    if (!CATEGORIES.includes(item.category)) throw new InvalidAiOutput("unknown category");
    if (typeof item.label !== "string") throw new InvalidAiOutput("label missing");
    const label = item.label.replace(/\s+/g, " ").trim();
    if (!label || label.length > MAX_LABEL_CHARS) throw new InvalidAiOutput("label length");
    return { title: item.title, category: item.category, label };
  });
  return items;
}

const PLACEHOLDER = /\{(\w+)\}/g;
const DIGIT = /\p{Nd}/u;
const MONTH_NAME = new RegExp(`\\b(${MONTHS_FULL.join("|")})\\b`);

export function validateReportTemplate(raw) {
  const template = typeof raw?.template === "string" ? raw.template.trim() : "";
  if (!template) throw new InvalidAiOutput("template missing");
  const freeText = template.replace(PLACEHOLDER, "");
  if (DIGIT.test(freeText)) throw new InvalidAiOutput("digits outside placeholders");
  if (MONTH_NAME.test(freeText)) throw new InvalidAiOutput("month outside placeholders");
  const names = [...template.matchAll(PLACEHOLDER)].map((m) => m[1]);
  if (!names.every((name) => REPORT_PLACEHOLDERS.includes(name))) throw new InvalidAiOutput("unknown placeholder");
  if (template.split(/\s+/).length > MAX_REPORT_WORDS) throw new InvalidAiOutput("too long");
  return template;
}

const STAT_NUMBERS = ["meetingHours", "focusHours", "cancelled", "travelDays", "deploys", "year", "meetingSeries"];
const STAT_TEXT = ["busiestMonth", "quietestMonth"];
const MAX_STAT_TEXT = 20;

export function cleanStats(input) {
  const stats = input?.stats;
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return null;
  const keys = Object.keys(stats);
  if (!keys.every((k) => STAT_NUMBERS.includes(k) || STAT_TEXT.includes(k))) return null;
  for (const key of keys) {
    const value = stats[key];
    if (STAT_NUMBERS.includes(key) && !(typeof value === "number" && Number.isFinite(value) && value >= 0)) return null;
    if (STAT_TEXT.includes(key) && !(typeof value === "string" && value.length <= MAX_STAT_TEXT)) return null;
  }
  return stats;
}
