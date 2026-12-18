import { q } from "@/server/db";
import { json, requireMe } from "@/server/http";
import { setTutor } from "@/server/people";

/** { tutor: id | null }. The owner moves a student to any Supervisor; a tutor can only let their own student go (null). */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const me = await requireMe(); if (me instanceof Response) return me;
  const id = Number((await params).id);
  const { tutor } = await req.json().catch(() => ({}));
  if (!Number.isInteger(id) || !(tutor === null || Number.isInteger(tutor))) return json({ error: "bad" }, 400);
  return (await setTutor(q, me, id, tutor)) ? json({ ok: true }) : json({ error: "forbidden" }, 403);
}
