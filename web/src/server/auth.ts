import { hashCode, hashToken, newToken } from "./codes";
import type { Q } from "./db";

export type Role = "student" | "supervisor";
export interface Me { id: number; name: string; role: Role; seesAll: boolean; supervisorId: number | null }
const toMe = (r: { id: number; name: string; role: Role; sees_all: boolean; supervisor_id: number | null }): Me =>
  ({ id: r.id, name: r.name, role: r.role, seesAll: r.sees_all, supervisorId: r.supervisor_id });

export const MAX_FAILS = 10;      // wrong codes from one address …
export const FAIL_WINDOW_MIN = 15; // … within this many minutes → wait

export type SignIn =
  | { ok: false; reason: "bad" | "slow" }
  | { ok: true; token: string; loginId: string; person: Me; telegram: boolean };

/** Checks the code and makes a new PENDING phone. Nothing can be read until the person says Yes in Telegram
    (or their Supervisor approves). */
export async function startSignIn(q: Q, code: string, ip: string, ua: string): Promise<SignIn> {
  const fails = await q(`select count(*)::int n from web.failed_signins where ip = $1 and at > now() - make_interval(mins => $2)`, [ip, FAIL_WINDOW_MIN]);
  if (fails.rows[0].n >= MAX_FAILS) return { ok: false, reason: "slow" };
  const p = await q(`select id, name, role, sees_all, supervisor_id, tg_id from web.people where code_hash = $1`, [hashCode(code)]);
  if (!p.rowCount) {
    await q(`insert into web.failed_signins (ip) values ($1)`, [ip]);
    return { ok: false, reason: "bad" };
  }
  const token = newToken();
  const d = await q(`insert into web.devices (token_hash, person_id, status, ua) values ($1, $2, 'pending', $3) returning id`,
    [hashToken(token), p.rows[0].id, ua.slice(0, 300)]);
  return { ok: true, token, loginId: d.rows[0].id, person: toMe(p.rows[0]), telegram: p.rows[0].tg_id != null };
}

export async function whoAmI(q: Q, token: string | undefined): Promise<{ person: Me; status: "pending" | "ok" | "denied"; loginId: string } | null> {
  if (!token) return null;
  const r = await q(`update web.devices d set last_seen = now() from web.people p
    where d.token_hash = $1 and p.id = d.person_id
    returning d.id, d.status, p.id pid, p.name, p.role, p.sees_all, p.supervisor_id`, [hashToken(token)]);
  if (!r.rowCount) return null;
  const x = r.rows[0];
  return { person: toMe({ id: x.pid, name: x.name, role: x.role, sees_all: x.sees_all, supervisor_id: x.supervisor_id }), status: x.status, loginId: x.id };
}

/** Yes/No for a pending phone. Only a pending phone can be decided, so a No can't be turned into a Yes later. */
export async function decideLogin(q: Q, loginId: string, yes: boolean, by: "telegram" | "supervisor"): Promise<boolean> {
  const r = await q(`update web.devices set status = $2, decided_at = now(), decided_by = $3 where id = $1 and status = 'pending'`,
    [loginId, yes ? "ok" : "denied", by]);
  return (r.rowCount ?? 0) > 0;
}

export async function signOutDevice(q: Q, token: string | undefined): Promise<void> {
  if (token) await q(`delete from web.devices where token_hash = $1`, [hashToken(token)]);
}

/** Signs in a phone that opened the site as a Telegram Mini App. The bot has already checked Telegram's signature,
    so Telegram itself proves who this is: the phone is ON straight away, no code and no Yes/No needed.
    If one Telegram account is both a Supervisor and a student, the Supervisor wins. Unknown account → null. */
export async function telegramSignIn(q: Q, tgId: number, ua: string): Promise<{ token: string; person: Me } | null> {
  const p = await q(`select id, name, role, sees_all, supervisor_id from web.people where tg_id = $1
    order by (role = 'supervisor') desc, id limit 1`, [tgId]);
  if (!p.rowCount) return null;
  const token = newToken();
  await q(`insert into web.devices (token_hash, person_id, status, ua, decided_at, decided_by) values ($1, $2, 'ok', $3, now(), 'telegram-app')`,
    [hashToken(token), p.rows[0].id, ua.slice(0, 300)]);
  return { token, person: toMe(p.rows[0]) };
}
