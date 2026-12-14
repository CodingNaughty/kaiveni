import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const globalForDatabase = globalThis as typeof globalThis & { weddingPool?: Pool };

export const pool = globalForDatabase.weddingPool ?? new Pool({ connectionString: process.env.DATABASE_URL });

if (process.env.NODE_ENV !== "production") {
  globalForDatabase.weddingPool = pool;
}

export const db = drizzle(pool, { schema });
