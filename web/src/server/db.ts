import pg from "pg";

export type Q = (text: string, params?: unknown[]) => Promise<{ rows: any[]; rowCount: number | null }>; // eslint-disable-line @typescript-eslint/no-explicit-any

let pool: pg.Pool | null = null;
/** The website's own login (DATABASE_URL). It can use the "web" schema only. */
export const q: Q = (text, params) => {
  if (!pool) pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 3, idleTimeoutMillis: 10_000 });
  return pool.query(text, params as unknown[]);
};
