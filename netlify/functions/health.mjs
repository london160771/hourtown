import { healthStatus } from "../lib/health-status.mjs";

export default async () =>
  Response.json(healthStatus(process.env), {
    headers: { "cache-control": "no-store" },
  });

export const config = { path: "/api/health" };
