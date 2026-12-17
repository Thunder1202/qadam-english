/* Typing checks for Writing and own sentences: is it the student's own typing?
   Thresholds ported from the old app (app/index.html typingReport). */

export interface TypingStats {
  ms: number;       // active typing time (gaps over 30 s don't count)
  keys: number;
  dels: number;     // corrections
  big: number;      // times more than 25 letters appeared at once
  maxBig: number;
  pastes: number;   // blocked paste or drop attempts
  leaves: number;   // left the page while writing
  sittings: number; // separate visits that added text
  events: { t: number; text: string }[]; // snapshots for the Supervisor's replay
}

export const emptyStats = (): TypingStats => ({ ms: 0, keys: 0, dels: 0, big: 0, maxBig: 0, pastes: 0, leaves: 0, sittings: 0, events: [] });

const GAP = 30_000, BIG = 25, SNAP_EVERY = 3000, MAX_EVENTS = 400;

export function onKey(s: TypingStats, inputType: string, now: number, last: number | null): { s: TypingStats; last: number } {
  const ms = last != null && now - last < GAP ? s.ms + (now - last) : s.ms;
  const del = inputType.startsWith("delete");
  return { s: { ...s, ms, keys: s.keys + (del ? 0 : 1), dels: s.dels + (del ? 1 : 0) }, last: now };
}

export function onInput(s: TypingStats, prevLen: number, newLen: number, text: string, now: number): TypingStats {
  const d = newLen - prevLen;
  let { big, maxBig, events } = s;
  if (d > BIG) { big++; maxBig = Math.max(maxBig, d); }
  const lastEv = events[events.length - 1];
  if (!lastEv || now - lastEv.t >= SNAP_EVERY) {
    events = [...events, { t: now, text }];
    if (events.length > MAX_EVENTS) events = events.filter((_, i) => i % 2 === 0 || i === events.length - 1);
  }
  return { ...s, big, maxBig, events };
}

export const finalSnapshot = (s: TypingStats, text: string, now: number): TypingStats =>
  s.events[s.events.length - 1]?.text === text ? s : { ...s, events: [...s.events, { t: now, text }] };

export function typingReport(s: TypingStats | null, words: number): { ok: boolean; flags: string[]; line: string } {
  if (!s) return { ok: false, flags: ["not tracked"], line: "Typing: not tracked" };
  const mins = s.ms / 60000, flags: string[] = [];
  if (s.pastes > 0) flags.push(`tried to paste ${s.pastes}×`);
  if (s.big > 0) flags.push(`${s.big}× a big piece of text appeared at once (up to ${s.maxBig} letters)`);
  if (s.leaves >= 3) flags.push(`left the page ${s.leaves}× while writing`);
  if (mins > 0.5 && words / mins > 40) flags.push(`very fast: ${Math.round(words / mins)} words per minute`);
  if (words >= 60 && s.dels < words * 0.04) flags.push("almost no corrections");
  const ok = flags.length === 0;
  const line = `${Math.max(1, Math.round(mins))} min active · ${s.keys} keys · ${s.dels} corrections · left the page ${s.leaves}× · paste blocked ${s.pastes}×`;
  return { ok, flags, line };
}

export const wordCount = (t: string) => (t.trim().match(/[A-Za-z0-9'’-]+/g) ?? []).length;
