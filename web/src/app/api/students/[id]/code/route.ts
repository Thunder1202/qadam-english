import { q } from "@/server/db";
import { json, requireMe } from "@/server/http";
import { newCodeFor } from "@/server/people";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const me = await requireMe(); if (me instanceof Response) return me;
  const code = await newCodeFor(q, me, Number((await params).id));
  return code ? json({ code }) : json({ error: "forbidden" }, 403);
}
