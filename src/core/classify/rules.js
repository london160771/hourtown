import { KEYWORDS, RULE_ORDER, UNCLEAR_DEFAULT } from "./keywords.js";
import { MAX_LABEL_CHARS } from "../config.js";

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const MATCHERS = Object.fromEntries(
  RULE_ORDER.map((category) => [
    category,
    new RegExp(`(^|[^\\p{L}\\p{N}])(${KEYWORDS[category].map(escapeRegExp).join("|")})(?=$|[^\\p{L}\\p{N}])`, "iu"),
  ]),
);

export function ruleCategory(title) {
  const text = String(title || "");
  return RULE_ORDER.find((category) => MATCHERS[category].test(text)) || null;
}

export function safeLabel(title) {
  const trimmed = String(title || "").replace(/\s+/g, " ").trim();
  if (trimmed.length <= MAX_LABEL_CHARS) return trimmed || "Untitled";
  return `${trimmed.slice(0, MAX_LABEL_CHARS - 1).trimEnd()}…`;
}

function dominantKind(series) {
  const spans = series.occurrences.filter((o) => o.kind === "span");
  if (spans.length * 2 <= series.occurrences.length) return "timed";
  return spans.some((o) => o.days.length > 1) ? "multiDay" : "singleDay";
}

export function classifyWithRules(seriesList) {
  return seriesList.map((series) => {
    const category = ruleCategory(series.title);
    return {
      key: series.key,
      category: category || UNCLEAR_DEFAULT[dominantKind(series)],
      label: safeLabel(series.title),
      sure: Boolean(category),
    };
  });
}
