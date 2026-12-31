import { Pool } from "pg";

const connectionString =
  process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/oikko";

export const pgPool = new Pool({
  connectionString,
  ssl: connectionString.includes("sslmode=require")
    ? { rejectUnauthorized: false }
    : undefined,
});

let tableInitialized = false;

export async function ensurePaymentsTable(): Promise<void> {
  if (tableInitialized) return;
  await pgPool.query(`
    CREATE TABLE IF NOT EXISTS payments (
      id SERIAL PRIMARY KEY,
      tran_id VARCHAR(120) UNIQUE NOT NULL,
      event_id VARCHAR(120) NOT NULL,
      user_email VARCHAR(255) NOT NULL,
      amount NUMERIC(10, 2) NOT NULL,
      currency VARCHAR(10) NOT NULL DEFAULT 'BDT',
      status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
      val_id VARCHAR(120),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  tableInitialized = true;
}
