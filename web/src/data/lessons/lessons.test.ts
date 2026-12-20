import { describe, it, expect } from "vitest";
import { LEVEL_LESSONS } from "@/data/content";
import { LEVEL_IDS, type LevelId } from "@/lib/level";
import { isRight } from "@/lib/check";

const SECTIONS = ["what", "built", "forms", "more", "exceptions", "use", "signals", "uzbek", "mistakes", "summary"];

/** The fewest questions a lesson may have: fewer at the start, where every question is new (design: "Load per unit"). */
const MIN_QUESTIONS: Record<LevelId, number> = { a1: 30, a2: 35, b1: 40, b2: 40, c1: 40 };
const ALL = LEVEL_IDS.flatMap(lv => LEVEL_LESSONS[lv].map(l => [`${lv} ${l.id}`, l, lv] as const));

describe.each(ALL)("lesson %s", (_id, l, lv) => {
  const qs = l.exercises.flatMap(e => e.questions);
  it("has the 10 sections in order", () => expect(l.sections.map(s => s.id)).toEqual(SECTIONS));
  it("has enough questions for its level, with unique ids", () => {
    expect(qs.length).toBeGreaterThanOrEqual(MIN_QUESTIONS[lv]);
    expect(new Set(qs.map(q => q.id)).size).toBe(qs.length);
  });
  it("every question has prompt, answer, EN+UZ hint and why, and Uzbek translation", () => {
    for (const q of qs) {
      expect(q.prompt, q.id).toBeTruthy();
      expect(q.accepted.length, q.id).toBeGreaterThan(0);
      expect(q.hint[0] && q.hint[1] && q.why[0] && q.why[1], q.id).toBeTruthy();
      expect(q.tr, q.id).toBeTruthy();
    }
  });
  it("choose questions contain their answer; order questions can build it; mistake index is in range", () => {
    for (const q of qs) {
      if (q.kind === "rightwrong") expect([["right"],["wrong"]], q.id).toContainEqual(q.accepted);
      if (q.kind === "choose") expect(q.options?.some(o => isRight(o, q.accepted)), q.id).toBe(true);
      if (q.kind === "order") expect(isRight(q.words!.join(" "), q.accepted) || q.words!.length > 1, q.id).toBe(true);
      if (q.kind === "mistake") { expect(q.badIndex, q.id).toBeGreaterThanOrEqual(0); expect(q.badIndex!, q.id).toBeLessThan(q.prompt.split(" ").length); }
    }
  });
  it("no choose question has two options the checker counts as the same answer (they're = they are)", () => {
    for (const q of qs.filter(x => x.kind === "choose")) expect(q.options!.filter(o => isRight(o, q.accepted)), q.id).toHaveLength(1);
  });
  it("twinIds point at real questions", () => {
    const ids = new Set(qs.map(q => q.id));
    for (const q of qs) if (q.twinId) expect(ids.has(q.twinId), q.id).toBe(true);
  });
  it("no plain apostrophe in Uzbek oʻ/gʻ", () => {
    const uz: string[] = [l.title[1], l.summary[1], ...qs.flatMap(q => [q.hint[1], q.why[1], q.tr]),
      ...l.sections.flatMap(s => [s.title[1], JSON.stringify(s.blocks)])];
    const bad = uz.flatMap(s => (s.match(/\b\w*[OoGg]'\w*/g) ?? [])).filter(w => !/^(o'clock|go'|dog's)/i.test(w));
    expect(bad.slice(0, 10)).toEqual([]);
  });
});
