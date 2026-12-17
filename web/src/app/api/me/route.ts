import { whoAmI } from "@/server/auth";
import { q } from "@/server/db";
import { json, token } from "@/server/http";

export async function GET() {
  const w = await whoAmI(q, await token());
  if (!w) return json({ error: "signed-out" }, 401);
  return json({ status: w.status, person: { id: w.person.id, name: w.person.name, role: w.person.role } });
}
