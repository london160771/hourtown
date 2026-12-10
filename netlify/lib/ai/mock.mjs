import { ruleCategory, safeLabel } from "../../../src/core/classify/rules.js";
import { FALLBACK_TEMPLATE } from "../../../src/core/report/template.js";

export function mockClassify(titles) {
  return { items: titles.map((title) => ({ title, category: ruleCategory(title) || "other", label: safeLabel(title) })) };
}

export function mockReport() {
  return { template: FALLBACK_TEMPLATE };
}
