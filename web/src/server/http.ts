import { cookies, headers } from "next/headers";
import { whoAmI, type Me } from "./auth";
import { q } from "./db";

export const COOKIE = "qd_s";
export const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

export async function token() { return (await cookies()).get(COOKIE)?.value; }
export async function ip() {
  const h = await headers();
  return (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
}
export async function setToken(t: string | null) {
  const c = await cookies();
  if (t) c.set(COOKIE, t, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 400 * 86400 });
  else c.delete(COOKIE);
}
/** The signed-in person on a confirmed phone, or an error response. */
export async function requireMe(): Promise<Me | Response> {
  const w = await whoAmI(q, await token());
  if (!w) return json({ error: "signed-out" }, 401);
  if (w.status !== "ok") return json({ error: w.status }, 403);
  return w.person;
}
