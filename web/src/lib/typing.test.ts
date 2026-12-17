import { describe, it, expect } from "vitest";
import { typingReport, emptyStats, onKey, onInput, type TypingStats } from "./typing";

const base = (o: Partial<TypingStats> = {}): TypingStats => ({ ...emptyStats(), ms: 20 * 60000, keys: 900, dels: 40, ...o });

describe("typingReport (thresholds from the old app)", () => {
  it("clean typing is ok", () => expect(typingReport(base(), 150)).toMatchObject({ ok: true, flags: [] }));
  it("not tracked is not ok", () => expect(typingReport(null, 100).ok).toBe(false));
  it("pastes > 0 flags; 0 does not", () => {
    expect(typingReport(base({ pastes: 1 }), 150).flags.join()).toMatch(/paste/);
    expect(typingReport(base({ pastes: 0 }), 150).ok).toBe(true);
  });
  it("big > 0 flags", () => expect(typingReport(base({ big: 1, maxBig: 120 }), 150).flags.join()).toMatch(/120 letters/));
  it("leaves >= 3 flags; 2 does not", () => {
    expect(typingReport(base({ leaves: 3 }), 150).ok).toBe(false);
    expect(typingReport(base({ leaves: 2 }), 150).ok).toBe(true);
  });
  it("over 40 wpm after half a minute flags; exactly 40 does not", () => {
    expect(typingReport(base({ ms: 60000 }), 41).flags.join()).toMatch(/41 words per minute/);
    expect(typingReport(base({ ms: 60000 }), 40).ok).toBe(true);
    expect(typingReport(base({ ms: 20000 }), 100).flags.join()).not.toMatch(/per minute/); // under half a minute: not judged
  });
  it("60+ words with corrections under 4% of words flags", () => {
    expect(typingReport(base({ dels: 3 }), 100).flags.join()).toMatch(/corrections/); // 3 < 4
    expect(typingReport(base({ dels: 4 }), 100).ok).toBe(true);
    expect(typingReport(base({ dels: 0 }), 59).ok).toBe(true);
  });
});

describe("recording", () => {
  it("counts keys and deletes, and only active time (gaps over 30 s don't count)", () => {
    let s = emptyStats(); let last: number | null = null;
    [[0, "k"], [1000, "k"], [2000, "d"], [40000, "k"], [41000, "k"]].forEach(([t, k]) => { ({ s, last } = onKey(s, k === "d" ? "deleteContentBackward" : "insertText", t as number, last)); });
    expect(s).toMatchObject({ keys: 4, dels: 1, ms: 3000 });
  });
  it("a jump of more than 25 letters at once counts as big", () => {
    let s = onInput(emptyStats(), 10, 40, "x".repeat(40), 0);
    expect(s).toMatchObject({ big: 1, maxBig: 30 });
    s = onInput(s, 40, 60, "x".repeat(60), 1);
    expect(s.big).toBe(1);
  });
  it("keeps snapshots for the replay, at most one every 3 seconds", () => {
    let s = emptyStats();
    s = onInput(s, 0, 1, "a", 0); s = onInput(s, 1, 2, "ab", 1000); s = onInput(s, 2, 3, "abc", 4000);
    expect(s.events.map(e => e.text)).toEqual(["a", "abc"]);
  });
});
