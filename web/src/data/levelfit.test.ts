import { describe, it, expect } from "vitest";
import { CORE, A1_WORDS } from "./wordlists/a1";
import { A2_WORDS } from "./wordlists/a2";
import { UNITS, LEVEL_LESSONS } from "./content";
import { PLACEMENT } from "./placement";
import { knownShare, baseForms } from "@/lib/levelfit";
import type { LevelId } from "@/lib/level";

/* Level fit (design: "Checking the level"): A1/A2 units teach words from their own list, and their texts are 95% words
   the student knows: the core words, the level's list, and every word taught in the units up to this one. */

const BAND: Partial<Record<LevelId, Set<string>>> = { a1: new Set([...CORE, ...A1_WORDS]), a2: new Set([...CORE, ...A1_WORDS, ...A2_WORDS]) };
const inBand = (band: Set<string>, en: string) => en.toLowerCase().split(/[\s/]+/).every(w => baseForms(w.replace(/[^a-z'-]/g, "")).some(f => band.has(f)));

/** Known words by the end of each unit. */
function knownBy(lv: LevelId, unit: number): Set<string> {
  const k = new Set(BAND[lv]);
  for (const u of UNITS[lv].slice(0, unit)) for (const w of u.words ?? []) for (const p of w.en.toLowerCase().split(/\s+/)) k.add(p);
  return k;
}

describe("the reference lists", () => {
  it("are big enough to write simple texts with", () => {
    expect(CORE.size).toBeGreaterThan(150);
    expect(A1_WORDS.size).toBeGreaterThan(450);
    expect(A2_WORDS.size).toBeGreaterThan(350);
  });
  it("cover the A1 part of the level test (95% rule)", () => {
    for (const q of PLACEMENT.filter(x => x.part === 1)) {
      const r = knownShare([q.text ?? "", q.prompt, ...(q.options ?? [])].join(" "), BAND.a1!);
      expect(r.share, `${q.id}: ${r.unknown.join(", ")}`).toBeGreaterThanOrEqual(0.95);
    }
  });
});

describe.each(["a1", "a2"] as const)("level %s", lv => {
  it("teaches only words from its band (A2 units 13–18 may add up to 3 general words each)", () => {
    for (const u of UNITS[lv]) {
      const out = (u.words ?? []).filter(w => !inBand(BAND[lv]!, w.en)).map(w => w.en);
      const allowed = lv === "a2" && u.n >= 13 ? 3 : 0;
      expect(out.length, `${lv} unit ${u.n}: ${out.join(", ")}`).toBeLessThanOrEqual(allowed);
    }
  });
  it("teaches 15 (A1) or 20 (A2) words a unit", () => {
    for (const u of UNITS[lv]) if (u.words) expect(u.words.length, `unit ${u.n}`).toBe(lv === "a1" ? 15 : 20);
  });
  it("writes example sentences and listening questions in words the student knows (95%)", () => {
    for (const u of UNITS[lv]) {
      const k = knownBy(lv, u.n); // words explained in the listening's word box count as known there
      for (const w of u.listen?.words ?? []) for (const x of w.en.toLowerCase().split(/\s+/)) k.add(x);
      const texts = [...(u.words ?? []).map(w => w.ex), ...(u.listen?.questions ?? []).map(q => [q.q, ...q.options].join(" "))];
      if (!texts.length) continue;
      const r = knownShare(texts.join(" "), k);
      expect(r.share, `${lv} unit ${u.n}: ${[...new Set(r.unknown)].join(", ")}`).toBeGreaterThanOrEqual(0.95);
    }
  });
  it("writes grammar questions in words the student knows (95%)", () => {
    LEVEL_LESSONS[lv].forEach((l, i) => {
      const k = knownBy(lv, i + 1);
      const text = l.exercises.flatMap(e => e.questions).map(q => [q.kind === "translate" ? "" : q.prompt, ...q.accepted, ...(q.options ?? []), ...(q.words ?? [])].join(" ")).join(" ");
      const r = knownShare(text, k);
      expect(r.share, `${lv} unit ${i + 1}: ${[...new Set(r.unknown)].slice(0, 20).join(", ")}`).toBeGreaterThanOrEqual(0.95);
    });
  });
});
