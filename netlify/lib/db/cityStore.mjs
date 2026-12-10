export function createCityStore(sql) {
  return {
    async insert(slug, summary, deleteKeyHash) {
      const rows = await sql`INSERT INTO cities (slug, summary, delete_key_hash) VALUES (${slug}, ${JSON.stringify(summary)}::jsonb, ${deleteKeyHash}) ON CONFLICT (slug) DO NOTHING RETURNING slug`;
      return rows.length === 1;
    },
    async find(slug) {
      const rows = await sql`SELECT summary, delete_key_hash FROM cities WHERE slug = ${slug}`;
      if (rows.length === 0) return null;
      const summary = typeof rows[0].summary === "string" ? JSON.parse(rows[0].summary) : rows[0].summary;
      return { summary, deleteKeyHash: rows[0].delete_key_hash };
    },
    async remove(slug) {
      const rows = await sql`DELETE FROM cities WHERE slug = ${slug} RETURNING slug`;
      return rows.length === 1;
    },
  };
}
