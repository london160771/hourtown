import { readJson, json, badRequest, errorResponse, RequestError } from "../lib/http.mjs";
import { BODY_LIMITS } from "../lib/config.mjs";
import { cleanStats } from "../lib/ai/validate.mjs";
import { writeReport } from "../lib/ai/service.mjs";
import { aiBudgetFor } from "../lib/db/budgetFor.mjs";

export default async (req) => {
  try {
    const stats = cleanStats(await readJson(req, BODY_LIMITS.report));
    if (!stats) throw new RequestError(400, "invalid_stats");
    return json(await writeReport(stats, process.env, aiBudgetFor(process.env)));
  } catch (error) {
    if (error instanceof RequestError) return badRequest(error);
    console.error("report_failed", error);
    return errorResponse("ai_unavailable", 500, { reason: "server_error" });
  }
};

export const config = { path: "/api/report", method: "POST" };
