import { getDatabase } from "@netlify/database";

let connection;

export function databaseSql() {
  connection ??= getDatabase();
  return connection.sql;
}
