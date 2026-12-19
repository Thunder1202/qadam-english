import { canAccess, getAll, getKey, mayWriteKey, MAX_VALUE_BYTES, putKey } from "@/server/data";
import { notifyBot, watchedKey, workEvents } from "@/server/notify";
import { q } from "@/server/db";
import { json, requireMe } from "@/server/http";

const target = (v: unknown, me: number) => (v == null || v === "" ? me : Number(v));

export async function GET(req: Request) {
  const me = await requireMe(); if (me instanceof Response) return me;
  const id = target(new URL(req.url).searchParams.get("for"), me.id);
  if (!Number.isInteger(id) || !(await canAccess(q, me, id))) return json({ error: "forbidden" }, 403);
  return json(await getAll(q, id));
}

export async function PUT(req: Request) {
  const me = await requireMe(); if (me instanceof Response) return me;
  const text = await req.text();
  if (text.length > MAX_VALUE_BYTES) return json({ error: "too-big" }, 413);
  const b = JSON.parse(text || "{}");
  const id = target(b.for, me.id);
  if (typeof b.key !== "string" || !b.key || b.key.length > 80 || !("value" in b)) return json({ error: "bad" }, 400);
  if (!Number.isInteger(id) || !(await canAccess(q, me, id)) || !mayWriteKey(me, id, b.key)) return json({ error: "forbidden" }, 403);
  const before = watchedKey(b.key) ? await getKey(q, id, b.key) : undefined;
  await putKey(q, id, b.key, b.value);
  if (before !== undefined) await notifyBot(id, workEvents(b.key, before, b.value, me.id === id)); // work sent or checked → Telegram
  return json({ ok: true });
}
