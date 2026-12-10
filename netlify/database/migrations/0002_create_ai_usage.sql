CREATE TABLE IF NOT EXISTS ai_usage (
  day date NOT NULL,
  kind text NOT NULL,
  count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (day, kind)
);
