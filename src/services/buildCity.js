import { prepareYear, summaryFromPrepared } from "../core/pipeline.js";
import { FALLBACK_TEMPLATE, fillReport, reportValues } from "../core/report/template.js";
import { classifyRemote, reportRemote } from "./api.js";

function noticeFrom(...errors) {
  return errors.some((e) => e?.code === "rate_limited") ? "rate_limited" : null;
}

export async function sortYear(occurrences, year) {
  const prepared = prepareYear(occurrences, year);
  const ai = await classifyRemote(prepared.titles);
  const summary = summaryFromPrepared(prepared, { aiItems: ai.ok ? ai.result.items : null, createdAt: new Date().toISOString() });
  return { summary, error: ai.error };
}

export async function writeCityReport(summary) {
  const values = reportValues(summary);
  const report = await reportRemote(values);
  const template = report.ok ? report.result.template : FALLBACK_TEMPLATE;
  return { report: fillReport(template, values), reportBy: report.ok ? "ai" : "template", error: report.error };
}

export async function buildCity(occurrences, year, onStep = () => {}) {
  onStep("sorting");
  const sorted = await sortYear(occurrences, year);
  onStep("building");
  const report = await writeCityReport(sorted.summary);
  return {
    summary: { ...sorted.summary, report: report.report, reportBy: report.reportBy },
    notice: noticeFrom(sorted.error, report.error),
  };
}
