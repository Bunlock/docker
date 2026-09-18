import { Pool } from 'pg';

async function migrate(): Promise<void> {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is required');
  }

  const pool = new Pool({ connectionString, max: 1 });
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS visits (
        id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        server_id text NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now()
      )
    `);
    console.log('Migration completed');
  } finally {
    await pool.end();
  }
}

migrate().catch((error: unknown) => {
  console.error('Migration failed', error);
  process.exitCode = 1;
});
