import { handleCities } from "../lib/cities/handler.mjs";
import { createCityStore } from "../lib/db/cityStore.mjs";
import { databaseSql } from "../lib/db/database.mjs";
import { databaseConfigured } from "../lib/health-status.mjs";
import { errorResponse } from "../lib/http.mjs";

function unavailable(req, reason) {
  return errorResponse(req.method === "POST" ? "save_failed" : "city_unavailable", 503, { reason });
}

export default async (req, context) => {
  const slug = context?.params?.slug;
  if (!databaseConfigured(process.env)) return unavailable(req, "database_not_configured");
  try {
    return await handleCities(req, slug, createCityStore(databaseSql()));
  } catch (error) {
    console.error("cities_failed", error?.name, error?.message);
    return unavailable(req, "database_error");
  }
};

export const config = {
  path: ["/api/cities", "/api/cities/:slug"],
  method: ["GET", "POST", "DELETE"],
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
