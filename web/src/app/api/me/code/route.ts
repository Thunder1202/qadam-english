import { q } from "@/server/db";
import { json, requireMe } from "@/server/http";
import { newOwnCode } from "@/server/people";

/** A new code for me (from a phone that is already signed in and confirmed). */
export async function POST() {
  const me = await requireMe(); if (me instanceof Response) return me;
  return json({ code: await newOwnCode(q, me) });
}
