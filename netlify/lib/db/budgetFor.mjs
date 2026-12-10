import { databaseConfigured } from "../health-status.mjs";
import { createAiBudget, closedBudget } from "./aiBudget.mjs";
import { databaseSql } from "./database.mjs";

export function aiBudgetFor(env) {
  return databaseConfigured(env) ? createAiBudget(databaseSql()) : closedBudget;
}
