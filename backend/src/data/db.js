import pg from 'pg';
import { readDb } from './store.js';

const { Pool } = pg;

let pool = null;

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

export function getPool() {
  if (!pool && process.env.DATABASE_URL) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }
    });
  }
  return pool;
}

export async function initDatabase() {
  const dbPool = getPool();
  if (!dbPool) return false;

  await dbPool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      division TEXT NOT NULL DEFAULT 'adorn',
      price INTEGER NOT NULL,
      rental_price_per_day INTEGER NOT NULL,
      is_rentable BOOLEAN NOT NULL DEFAULT true,
      material TEXT,
      finish TEXT,
      weight TEXT,
      description TEXT,
      image TEXT,
      featured BOOLEAN NOT NULL DEFAULT false,
      in_stock BOOLEAN NOT NULL DEFAULT true,
      tags JSONB NOT NULL DEFAULT '[]'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS custom_sets (
      id TEXT PRIMARY KEY,
      set_name TEXT NOT NULL,
      mode TEXT NOT NULL,
      rental_days INTEGER,
      items JSONB NOT NULL,
      raw_total INTEGER NOT NULL,
      discount_rate NUMERIC NOT NULL,
      discount_amount INTEGER NOT NULL,
      final_total INTEGER NOT NULL,
      customer_name TEXT,
      customer_phone TEXT,
      customer_email TEXT,
      event_date TEXT,
      notes TEXT,
      status TEXT NOT NULL DEFAULT 'curated',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      product_name TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      customer_email TEXT,
      customer_phone TEXT NOT NULL,
      start_date TEXT NOT NULL,
      days INTEGER NOT NULL,
      fitting_preference TEXT,
      estimated_total INTEGER NOT NULL,
      notes TEXT,
      status TEXT NOT NULL DEFAULT 'pending_confirmation',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS waitlist (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT,
      interest TEXT NOT NULL DEFAULT 'Attire',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      items JSONB NOT NULL,
      total_amount INTEGER NOT NULL,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      customer_email TEXT,
      shipping_address TEXT,
      status TEXT NOT NULL DEFAULT 'confirmed_inquiry',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const countRes = await dbPool.query('SELECT COUNT(*)::int AS count FROM products');
  if (countRes.rows[0].count === 0) {
    const seed = readDb();
    for (const p of seed.products) {
      await dbPool.query(
        `INSERT INTO products (id, name, category, division, price, rental_price_per_day, is_rentable, material, finish, weight, description, image, featured, in_stock, tags)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
         ON CONFLICT (id) DO NOTHING`,
        [
          p.id,
          p.name,
          p.category,
          p.division || 'adorn',
          p.price,
          p.rentalPricePerDay,
          p.isRentable !== false,
          p.material || '',
          p.finish || '',
          p.weight || '',
          p.description || '',
          p.image || '',
          Boolean(p.featured),
          p.inStock !== false,
          JSON.stringify(p.tags || [])
        ]
      );
    }
  }

  return true;
}

export function mapProductRow(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    division: row.division,
    price: row.price,
    rentalPricePerDay: row.rental_price_per_day,
    isRentable: row.is_rentable,
    material: row.material,
    finish: row.finish,
    weight: row.weight,
    description: row.description,
    image: row.image,
    featured: row.featured,
    inStock: row.in_stock,
    tags: Array.isArray(row.tags) ? row.tags : []
  };
}
