import { aiGatewayConfigured, aiMockEnabled } from "../health-status.mjs";
import { CLASSIFY_MAX_TOKENS, REPORT_MAX_TOKENS } from "../config.mjs";
import { CLASSIFY_SYSTEM, CLASSIFY_SCHEMA, REPORT_SYSTEM, REPORT_SCHEMA, classifyMessage, reportMessage } from "./prompts.mjs";
import { validateClassification, validateReportTemplate } from "./validate.mjs";
import { mockClassify, mockReport } from "./mock.mjs";
import { askForJson } from "./model.mjs";
import { FALLBACK_TEMPLATE } from "../../../src/core/report/template.js";
import { errorBody } from "../http.mjs";

function unavailable(reason) {
  return errorBody("ai_unavailable", { reason });
}

async function run(env, { mock, request, validate }) {
  if (aiMockEnabled(env)) return { value: validate(mock()), sortedBy: "ai" };
  if (!aiGatewayConfigured(env)) return { error: unavailable("gateway_not_configured") };
  try {
    return { value: validate(await request()), sortedBy: "ai" };
  } catch (cause) {
    console.error("ai_unavailable", cause?.name, cause?.message);
    return { error: unavailable(cause?.name === "InvalidAiOutput" ? "invalid_output" : "request_failed") };
  }
}

export async function classifyTitles(titles, env) {
  if (titles.length === 0) return { items: [], sortedBy: "rules" };
  const result = await run(env, {
    mock: () => mockClassify(titles),
    request: () => askForJson({ system: CLASSIFY_SYSTEM, message: classifyMessage(titles), schema: CLASSIFY_SCHEMA, maxTokens: CLASSIFY_MAX_TOKENS }),
    validate: (raw) => validateClassification(raw, titles),
  });
  return result.error ? { items: [], sortedBy: "rules", error: result.error } : { items: result.value, sortedBy: "ai" };
}

export async function writeReport(stats, env) {
  const result = await run(env, {
    mock: () => mockReport(),
    request: () => askForJson({ system: REPORT_SYSTEM, message: reportMessage(stats), schema: REPORT_SCHEMA, maxTokens: REPORT_MAX_TOKENS }),
    validate: (raw) => validateReportTemplate(raw),
  });
  return result.error ? { template: FALLBACK_TEMPLATE, sortedBy: "rules", error: result.error } : { template: result.value, sortedBy: "ai" };
}
