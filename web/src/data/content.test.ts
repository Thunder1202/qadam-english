import { describe, it, expect } from "vitest";
import { UNITS, openUnits, lessonFor, levelLock, MIN_WORDS, GRAMMAR_TITLES } from "./content";
import { lk, isLevelId } from "@/lib/level";
import { emptyProgress, withReview, withStep, withCheckpoint, STEPS, REVIEW_AFTER, type Progress } from "@/lib/progress";

const pass = { passed: true, score: 10, total: 10, tries: 1, at: 1 };
const finishedB1 = (): Progress => {
  let p = emptyProgress();
  for (let u = 1; u <= 18; u++) for (const s of STEPS) p = withStep(p, u, s, pass);
  REVIEW_AFTER.forEach((_, i) => { p = withReview(p, i + 1, pass); });
  for (const n of [1, 2, 3]) p = withCheckpoint(p, pass, n);
  return p;
};

describe("levels", () => {
  it("B1 keeps its old storage keys; B2 has its own", () => {
    expect(lk("b1", "progress")).toBe("progress");
    expect(lk("b1", "grammar-u3")).toBe("grammar-u3");
    expect(lk("b2", "progress")).toBe("b2-progress");
    expect(lk("b2", "words-u3")).toBe("b2-words-u3");
  });
  it("knows only b1 and b2", () => {
    expect(isLevelId("b1")).toBe(true);
    expect(isLevelId("b2")).toBe(true);
    expect(isLevelId("c1")).toBe(false);
    expect(isLevelId(undefined)).toBe(false);
  });
  it("B2 has 18 units with 25 words, listening and an Uzbek writing task, and its own grammar list", () => {
    expect(UNITS.b2).toHaveLength(18);
    for (const u of UNITS.b2) {
      expect(u.words, `unit ${u.n}`).toHaveLength(25);
      expect(u.listen?.questions.length).toBeGreaterThan(0);
      expect(u.listen?.mp3).toMatch(/^https:\/\/downloads\.bbc\.co\.uk\/.+\.mp3$/);
      expect(u.writing?.promptUz.length).toBeGreaterThan(20);
    }
    const uz = UNITS.b2.flatMap(u => [...(u.words ?? []).map(w => w.uz), u.writing?.promptUz ?? "", ...(u.listen?.words ?? []).map(w => w.uz)]);
    expect(uz.filter(s => /[og]'/i.test(s))).toEqual([]);
    expect(GRAMMAR_TITLES.b2).toHaveLength(18);
    expect(MIN_WORDS.b2).toBeGreaterThan(MIN_WORDS.b1);
  });
  it("a unit is open only when its grammar is written, counting from unit 1", () => {
    expect(openUnits("b1")).toBe(18);
    const n = openUnits("b2");
    for (let u = 1; u <= n; u++) expect(lessonFor("b2", u), `b2 unit ${u}`).toBeTruthy();
    expect(lessonFor("b2", n + 1)).toBeUndefined();
  });
  it("B2 stays locked until all of B1 is finished", () => {
    expect(levelLock("b1", emptyProgress())).toBeNull();
    expect(levelLock("b2", emptyProgress())!.en).toBe("Finish B1 first");
    const almost = finishedB1();
    delete almost.checkpoint3;
    expect(levelLock("b2", almost)!.en).toBe("Finish B1 first");
    expect(levelLock("b2", finishedB1())).toBeNull();
  });
});
