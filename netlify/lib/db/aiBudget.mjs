import { AI_DAILY_CAP } from "../config.mjs";

export function createAiBudget(sql, caps = AI_DAILY_CAP) {
  return {
    async take(kind) {
      const rows = await sql`INSERT INTO ai_usage (day, kind, count) VALUES (CURRENT_DATE, ${kind}, 1) ON CONFLICT (day, kind) DO UPDATE SET count = ai_usage.count + 1 RETURNING count`;
      return Number(rows[0].count) <= caps[kind];
    },
  };
}

export const closedBudget = { take: async () => false };
