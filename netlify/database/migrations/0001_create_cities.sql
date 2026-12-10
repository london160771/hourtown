CREATE TABLE IF NOT EXISTS cities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  summary jsonb NOT NULL,
  delete_key_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
