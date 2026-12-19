import type { Me } from "./auth";
import type { Q } from "./db";

/** A student reads and writes only their own data; a Supervisor also their own students'; the owner everyone's. */
export async function canAccess(q: Q, me: Me, personId: number): Promise<boolean> {
  if (me.id === personId) return true;
  if (me.role !== "supervisor") return false;
  if (me.seesAll) return true;
  const r = await q(`select 1 from web.people where id = $1 and supervisor_id = $2`, [personId, me.id]);
  return (r.rowCount ?? 0) > 0;
}

/** Saved values only a Supervisor may write, even for their own row: the starting level they pick for a student. */
const SUPERVISOR_ONLY = new Set(["level-start"]);
export function mayWriteKey(me: { id: number; role: string }, personId: number, key: string): boolean {
  return !SUPERVISOR_ONLY.has(key) || me.role === "supervisor";
}

export async function getAll(q: Q, personId: number): Promise<Record<string, unknown>> {
  const r = await q(`select key, value from web.kv where person_id = $1`, [personId]);
  return Object.fromEntries(r.rows.map(x => [x.key, x.value]));
}

export const MAX_VALUE_BYTES = 1_000_000;
export async function putKey(q: Q, personId: number, key: string, value: unknown): Promise<void> {
  await q(`insert into web.kv (person_id, key, value) values ($1, $2, $3)
    on conflict (person_id, key) do update set value = excluded.value, updated_at = now()`, [personId, key, JSON.stringify(value)]);
}

export async function getKey(q: Q, personId: number, key: string): Promise<unknown> {
  const r = await q(`select value from web.kv where person_id = $1 and key = $2`, [personId, key]);
  return r.rows[0]?.value ?? null;
}
