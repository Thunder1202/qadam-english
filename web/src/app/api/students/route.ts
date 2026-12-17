import { q } from "@/server/db";
import { json, requireMe } from "@/server/http";
import { addStudent, listStudents } from "@/server/people";

export async function GET() {
  const me = await requireMe(); if (me instanceof Response) return me;
  if (me.role !== "supervisor") return json({ error: "forbidden" }, 403);
  return json(await listStudents(q, me));
}

export async function POST(req: Request) {
  const me = await requireMe(); if (me instanceof Response) return me;
  if (me.role !== "supervisor") return json({ error: "forbidden" }, 403);
  const { name } = await req.json().catch(() => ({}));
  if (typeof name !== "string" || !name.trim()) return json({ error: "name" }, 400);
  return json(await addStudent(q, me, name));
}
