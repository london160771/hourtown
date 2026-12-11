import { aiGatewayConfigured, aiMockEnabled } from "../health-status.mjs";
import { CLASSIFY_MAX_TOKENS, REPORT_MAX_TOKENS } from "../config.mjs";
import { CLASSIFY_SYSTEM, CLASSIFY_SCHEMA, REPORT_SYSTEM, REPORT_SCHEMA, classifyMessage, reportMessage } from "./prompts.mjs";
import { validateClassification, validateReportTemplate } from "./validate.mjs";
import { mockClassify, mockReport } from "./mock.mjs";
import { askForJson } from "./model.mjs";
import { FALLBACK_TEMPLATE } from "../../../src/core/report/template.js";
import { errorBody } from "../http.mjs";

function unavailable(reason, upstreamStatus) {
  return errorBody("ai_unavailable", Number.isInteger(upstreamStatus) ? { reason, upstreamStatus } : { reason });
}

async function withinBudget(budget, kind) {
  try {
    return (await budget.take(kind)) ? null : "daily_cap";
  } catch (cause) {
    console.error("ai_budget_unavailable", cause?.name, cause?.message);
    return "budget_unavailable";
  }
}

async function run(env, budget, { kind, mock, request, validate }) {
  if (aiMockEnabled(env)) return { value: validate(mock()), sortedBy: "ai" };
  if (!aiGatewayConfigured(env)) return { error: unavailable("gateway_not_configured") };
  const blocked = await withinBudget(budget, kind);
  if (blocked) return { error: unavailable(blocked) };
  try {
    return { value: validate(await request()), sortedBy: "ai" };
  } catch (cause) {
    console.error("ai_unavailable", cause?.name, cause?.message);
    return { error: unavailable(cause?.name === "InvalidAiOutput" ? "invalid_output" : "request_failed", cause?.status) };
  }
}

export async function classifyTitles(titles, env, budget) {
  if (titles.length === 0) return { items: [], sortedBy: "rules" };
  const result = await run(env, budget, {
    kind: "classify",
    mock: () => mockClassify(titles),
    request: () => askForJson({ system: CLASSIFY_SYSTEM, message: classifyMessage(titles), schema: CLASSIFY_SCHEMA, maxTokens: CLASSIFY_MAX_TOKENS }),
    validate: (raw) => validateClassification(raw, titles),
  });
  return result.error ? { items: [], sortedBy: "rules", error: result.error } : { items: result.value, sortedBy: "ai" };
}

export async function writeReport(stats, env, budget) {
  const result = await run(env, budget, {
    kind: "report",
    mock: () => mockReport(),
    request: () => askForJson({ system: REPORT_SYSTEM, message: reportMessage(stats), schema: REPORT_SCHEMA, maxTokens: REPORT_MAX_TOKENS }),
    validate: (raw) => validateReportTemplate(raw),
  });
  return result.error ? { template: FALLBACK_TEMPLATE, sortedBy: "rules", error: result.error } : { template: result.value, sortedBy: "ai" };
}
