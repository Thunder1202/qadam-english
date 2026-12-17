/* Online saving. Every key of the form P<personId>:<name> is sent to the server shortly after it changes,
   and filled from the server when a phone opens the site. The browser copy is a cache that also works offline:
   unsent saves wait in an outbox and go out again later. Last save wins for each key. */
import { LIVE } from "./config";

const P = "qd:";
const OUT = "qd:_outbox";
const WAIT_MS = 700;
let live = LIVE;
/** tests only */
export const _setLive = (v: boolean) => { live = v; };

export function parseKey(key: string): { id: number; key: string } | null {
  const m = /^P(\d+):(.+)$/.exec(key);
  return m ? { id: Number(m[1]), key: m[2] } : null;
}

const readOut = (): string[] => { try { return JSON.parse(localStorage.getItem(OUT) ?? "[]"); } catch { return []; } };
const writeOut = (keys: string[]) => localStorage.setItem(OUT, JSON.stringify(Array.from(new Set(keys))));
export const pending = () => readOut();

const timers = new Map<string, ReturnType<typeof setTimeout>>();

export function queuePush(key: string): void {
  if (!live || typeof window === "undefined" || !parseKey(key)) return;
  writeOut([...readOut(), key]);
  clearTimeout(timers.get(key));
  timers.set(key, setTimeout(() => { timers.delete(key); void send(key); }, WAIT_MS));
}

async function send(key: string): Promise<boolean> {
  const p = parseKey(key)!;
  const raw = localStorage.getItem(P + key);
  let value: unknown = null;
  try { value = raw == null ? null : JSON.parse(raw); } catch { value = null; }
  try {
    const r = await fetch("/api/data", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ for: p.id, key: p.key, value }) });
    if (!r.ok) return false;
    if (localStorage.getItem(P + key) === raw) writeOut(readOut().filter(k => k !== key)); // changed meanwhile → it is queued again
    return true;
  } catch { return false; }
}

/** Sends every save still waiting (after being offline, before signing out). */
export async function flushAll(): Promise<boolean> {
  if (!live) return true;
  let ok = true;
  for (const k of readOut()) { clearTimeout(timers.get(k)); timers.delete(k); ok = (await send(k)) && ok; }
  return ok;
}

/** Fills this phone with one person's saved data from the server. */
export async function pull(personId: number): Promise<boolean> {
  if (!live) return true;
  try {
    const r = await fetch(`/api/data?for=${personId}`);
    if (!r.ok) return false;
    const data: Record<string, unknown> = await r.json();
    const waiting = new Set(readOut());
    for (const [k, v] of Object.entries(data)) {
      const full = `P${personId}:${k}`;
      if (waiting.has(full)) continue;
      if (v === null) localStorage.removeItem(P + full);
      else localStorage.setItem(P + full, JSON.stringify(v));
    }
    window.dispatchEvent(new CustomEvent("qd-store", { detail: "*" }));
    return true;
  } catch { return false; }
}
