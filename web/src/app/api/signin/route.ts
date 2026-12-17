import { startSignIn } from "@/server/auth";
import { askBot } from "@/server/bot";
import { q } from "@/server/db";
import { ip, json, setToken } from "@/server/http";

export async function POST(req: Request) {
  const { code } = await req.json().catch(() => ({}));
  if (typeof code !== "string" || code.length > 40) return json({ ok: false, reason: "bad" }, 400);
  const r = await startSignIn(q, code, await ip(), req.headers.get("user-agent") ?? "");
  if (!r.ok) return json(r, r.reason === "slow" ? 429 : 401);
  await setToken(r.token);
  const botAsked = r.telegram ? await askBot(r.loginId) : false;
  return json({ ok: true, status: "pending", name: r.person.name, role: r.person.role, telegram: r.telegram, botAsked });
}
