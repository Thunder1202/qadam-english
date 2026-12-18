import { q } from "@/server/db";
import { json, requireMe } from "@/server/http";
import { listFreeStudents } from "@/server/people";

/** Students with no tutor yet: a Supervisor can take one. */
export async function GET() {
  const me = await requireMe(); if (me instanceof Response) return me;
  if (me.role !== "supervisor") return json({ error: "forbidden" }, 403);
  return json(await listFreeStudents(q, me));
}
