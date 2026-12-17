import { telegramSignIn } from "@/server/auth";
import { verifyTelegram } from "@/server/bot";
import { q } from "@/server/db";
import { json, setToken } from "@/server/http";

/** The site opened inside Telegram: sign in with the Telegram account (checked by the bot). */
export async function POST(req: Request) {
  const { initData } = await req.json().catch(() => ({}));
  if (typeof initData !== "string" || !initData || initData.length > 4096) return json({ ok: false, reason: "bad" }, 400);
  const tgId = await verifyTelegram(initData);
  if (tgId == null) return json({ ok: false, reason: "bad" }, 401);
  const r = await telegramSignIn(q, tgId, req.headers.get("user-agent") ?? "");
  if (!r) return json({ ok: false, reason: "unknown" }, 404);
  await setToken(r.token);
  return json({ ok: true, name: r.person.name, role: r.person.role });
}
