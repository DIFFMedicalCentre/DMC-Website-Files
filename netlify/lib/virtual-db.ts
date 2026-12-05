
import { Pool } from "pg";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

let pool: Pool | undefined;

export function virtualDb() {
  const connectionString =
    process.env.DMC_VIRTUAL_DATABASE_URL;

  if (!connectionString) {
    throw new Error("virtual_db_unconfigured");
  }

  if (pool) {
    return pool;
  }

  const ca =
    process.env.DMC_VIRTUAL_DATABASE_CA?.replace(/\\n/g, "\n") ||
    readFileSync(
      resolve(process.cwd(), "supabase-virtual-ca.crt"),
      "utf8"
    );

  pool = new Pool({
    connectionString,
    max: 2,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 10000,
    ssl: {
      ca,
      rejectUnauthorized: true,
    },
  });

  return pool;
}
