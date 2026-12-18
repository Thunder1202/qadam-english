import { q } from "@/server/db";
import { json, requireMe } from "@/server/http";
import { listTutors } from "@/server/people";

/** All Supervisors (tutors): only the owner gets this, to move a student from one tutor to another. */
export async function GET() {
  const me = await requireMe(); if (me instanceof Response) return me;
  if (me.role !== "supervisor" || !me.seesAll) return json({ error: "forbidden" }, 403);
  return json(await listTutors(q, me));
}
