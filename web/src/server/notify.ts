/* When a student sends work, or a Supervisor checks it, the bot tells the other person in Telegram.
   workEvents compares a saved value before and after; notifyBot passes the news to the bot. */
export type Level = "A1" | "A2" | "B1" | "B2" | "C1";
export type WorkEvent =
  | { kind: "sent"; what: "writing" | "sentences"; level: Level; unit: number }
  | { kind: "checked"; what: "writing"; level: Level; unit: number; verdict: "ok" | "redo"; note?: string }
  | { kind: "checked"; what: "sentence"; level: Level; unit: number; word: string; verdict: "ok" | "redo"; note?: string };

const KEY = /^(?:(a1|a2|b2|c1)-)?(writing|words)-u(\d{1,2})$/; // B1 keys have no prefix
const obj = (v: unknown): Record<string, unknown> => (v && typeof v === "object" && !Array.isArray(v) ? v as Record<string, unknown> : {});
type Sent = { word?: unknown; status?: unknown; note?: unknown };
const sentences = (v: unknown): Sent[] => { const s = obj(v).sentences; return Array.isArray(s) ? s.filter(x => x && typeof x === "object") as Sent[] : []; };
const verdictOf = (v: unknown) => (v === "ok" || v === "redo" ? v : undefined);
const noteOf = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim().slice(0, 300) : undefined);

/** What changed in one saved key. `bySelf` = the student saved it; otherwise their Supervisor did. */
export function workEvents(key: string, before: unknown, after: unknown, bySelf: boolean): WorkEvent[] {
  const m = KEY.exec(key);
  if (!m) return [];
  const level = (m[1] ?? "b1").toUpperCase() as Level, unit = Number(m[3]);
  if (m[2] === "writing") {
    const a = obj(after), b = obj(before), aSub = obj(a.submitted), bSub = obj(b.submitted);
    if (bySelf && typeof aSub.at === "number" && aSub.at !== bSub.at) return [{ kind: "sent", what: "writing", level, unit }];
    const v = verdictOf(a.verdict);
    if (!bySelf && v && v !== b.verdict) return [{ kind: "checked", what: "writing", level, unit, verdict: v, ...(noteOf(a.note) ? { note: noteOf(a.note) } : {}) }];
    return [];
  }
  const a = sentences(after), b = sentences(before);
  if (bySelf) {
    const pending = (l: Sent[]) => l.filter(x => x.status === "pending").length;
    return pending(b) === 0 && pending(a) > 0 ? [{ kind: "sent", what: "sentences", level, unit }] : [];
  }
  const out: WorkEvent[] = [];
  for (const x of a) {
    const v = verdictOf(x.status), old = b.find(y => y.word === x.word);
    if (v && typeof x.word === "string" && (!old || old.status !== v))
      out.push({ kind: "checked", what: "sentence", level, unit, word: x.word, verdict: v, ...(noteOf(x.note) ? { note: noteOf(x.note) } : {}) });
  }
  return out;
}

export const watchedKey = (key: string) => KEY.test(key);

/** Tells the bot (shared secret, never the bot token). Never fails the save: a missed message is not worth an error. */
export async function notifyBot(personId: number, events: WorkEvent[]): Promise<void> {
  const url = process.env.BOT_URL, secret = process.env.BOT_LOGIN_SECRET;
  if (!events.length || !url || !secret) return;
  try {
    await fetch(`${url.replace(/\/$/, "")}/notify`, {
      method: "POST", headers: { "content-type": "application/json", "x-qadam-secret": secret },
      body: JSON.stringify({ person: personId, events }), signal: AbortSignal.timeout(6000),
    });
  } catch { /* the bot is asleep or offline: the Supervisor page still shows everything */ }
}
