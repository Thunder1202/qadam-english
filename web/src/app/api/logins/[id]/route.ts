import { decideLogin } from "@/server/auth";
import { canAccess } from "@/server/data";
import { q } from "@/server/db";
import { json, requireMe } from "@/server/http";

/** The Supervisor's backup when Telegram can't confirm: approve or block a pending phone of one of their students. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const me = await requireMe(); if (me instanceof Response) return me;
  const id = (await params).id;
  const { yes } = await req.json().catch(() => ({}));
  const d = await q(`select person_id from web.devices where id::text = $1`, [id]);
  if (!d.rowCount || me.role !== "supervisor" || d.rows[0].person_id === me.id || !(await canAccess(q, me, d.rows[0].person_id))) return json({ error: "forbidden" }, 403);
  return json({ ok: await decideLogin(q, id, yes === true, "supervisor") });
}
