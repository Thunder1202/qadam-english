import { signOutDevice } from "@/server/auth";
import { q } from "@/server/db";
import { json, setToken, token } from "@/server/http";

export async function POST() {
  await signOutDevice(q, await token());
  await setToken(null);
  return json({ ok: true });
}
