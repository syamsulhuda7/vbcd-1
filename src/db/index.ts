import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './schema';

const databaseUrl = process.env.DATABASE_URL;

/**
 * Shared MySQL connection pool wrapped by Drizzle ORM.
 * Uses DATABASE_URL when provided, or standard local defaults.
 */
export const pool = mysql.createPool(
  databaseUrl
    ? { uri: databaseUrl }
    : {
        host: process.env.DB_HOST ?? 'localhost',
        port: Number(process.env.DB_PORT ?? 3306),
        user: process.env.DB_USER ?? 'root',
        password: process.env.DB_PASSWORD ?? '',
        database: process.env.DB_NAME ?? 'app_db',
      },
);

export const db = drizzle(pool, { schema, mode: 'default' });

/**
 * Verifies that the MySQL database is reachable.
 */
export async function checkDatabaseConnection(): Promise<boolean> {
  try {
    await db.execute(sql`SELECT 1`);
    return true;
  } catch {
    return false;
  }
}
