import { readJson, json, badRequest, errorResponse, RequestError } from "../lib/http.mjs";
import { BODY_LIMITS } from "../lib/config.mjs";
import { cleanTitles } from "../lib/ai/validate.mjs";
import { classifyTitles } from "../lib/ai/service.mjs";
import { aiBudgetFor } from "../lib/db/budgetFor.mjs";

export default async (req) => {
  try {
    const titles = cleanTitles(await readJson(req, BODY_LIMITS.classify));
    if (!titles) throw new RequestError(400, "invalid_titles");
    return json(await classifyTitles(titles, process.env, aiBudgetFor(process.env)));
  } catch (error) {
    if (error instanceof RequestError) return badRequest(error);
    console.error("classify_failed", error);
    return errorResponse("ai_unavailable", 500, { reason: "server_error" });
  }
};

export const config = {
  path: "/api/classify",
  method: "POST",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
