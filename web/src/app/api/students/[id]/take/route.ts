import { q } from "@/server/db";
import { json, requireMe } from "@/server/http";
import { takeStudent } from "@/server/people";

/** "Take": a student with no tutor becomes mine. */
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const me = await requireMe(); if (me instanceof Response) return me;
  const id = Number((await params).id);
  if (!Number.isInteger(id)) return json({ error: "bad" }, 400);
  return (await takeStudent(q, me, id)) ? json({ ok: true }) : json({ error: "taken" }, 409);
}
