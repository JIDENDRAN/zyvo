import { getPool, initDatabase } from './db.js';

async function main() {
  const ok = await initDatabase();
  if (!ok) {
    console.error('DATABASE_URL is not set.');
    process.exit(1);
  }
  const pool = getPool();
  const tables = await pool.query(
    "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name"
  );
  const count = await pool.query('SELECT COUNT(*)::int AS products FROM products');
  console.log('TABLES:', tables.rows.map((r) => r.table_name).join(', '));
  console.log('SEEDED_PRODUCTS:', count.rows[0].products);
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
