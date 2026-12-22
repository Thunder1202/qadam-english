import { describe, it, expect } from "vitest";
import { UNITS, openUnits, lessonFor, levelLock, currentLevel, startLevel, isSkipped, levelState, minWords, unitWordsNeeded, writingType, MIN_WORDS, GRAMMAR_TITLES, type AllProgress } from "./content";
import { lk, isLevelId, LEVEL_IDS } from "@/lib/level";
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
  it("knows a1, a2, b1, b2 and c1, in that order", () => {
    expect(LEVEL_IDS).toEqual(["a1", "a2", "b1", "b2", "c1"]);
    expect(isLevelId("a1")).toBe(true);
    expect(isLevelId("b1")).toBe(true);
    expect(isLevelId("b2")).toBe(true);
    expect(isLevelId("c1")).toBe(true);
    expect(isLevelId("c2")).toBe(false);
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
  it("C1 has 18 units; each finished one has 20 words, an embedded talk with 5 questions, and its own C1 writing type", () => {
    expect(UNITS.c1).toHaveLength(18);
    expect(GRAMMAR_TITLES.c1).toHaveLength(18);
    expect(MIN_WORDS.c1).toBe(220);
    const done = UNITS.c1.filter(u => u.words);
    expect(done.length).toBeGreaterThanOrEqual(4);
    for (const u of done) {
      expect(u.words, `c1 unit ${u.n}`).toHaveLength(20);
      for (const w of u.words!) expect(w.exUz, `${u.n} ${w.en}`).toBeTruthy();
      expect(u.listen?.video, `c1 unit ${u.n}`).toMatch(/^https:\/\/(embed\.ted\.com\/talks\/|www\.youtube-nocookie\.com\/embed\/)/);
      expect(u.listen?.questions).toHaveLength(5);
      for (const q of u.listen!.questions) { expect(q.options).toHaveLength(3); expect(q.qUz).toBeTruthy(); }
      expect(u.listen?.words).toHaveLength(6);
      expect(writingType("c1", u.writing!.type), `c1 unit ${u.n}`).toBeTruthy();
      expect(u.writing?.promptUz.length).toBeGreaterThan(20);
    }
    const uz = done.flatMap(u => [...u.words!.flatMap(w => [w.uz, w.exUz ?? ""]), u.writing!.promptUz, ...u.listen!.words.map(w => w.uz), ...u.listen!.questions.map(q => q.qUz ?? "")]);
    expect(uz.filter(s => /[og]'/i.test(s))).toEqual([]);
    expect(openUnits("c1")).toBe(done.length);
  });
  it("a unit is open only when its grammar is written, counting from unit 1", () => {
    expect(openUnits("b1")).toBe(18);
    const n = openUnits("b2");
    for (let u = 1; u <= n; u++) expect(lessonFor("b2", u), `b2 unit ${u}`).toBeTruthy();
    expect(lessonFor("b2", n + 1)).toBeUndefined();
  });
  const none = (): AllProgress => ({ a1: emptyProgress(), a2: emptyProgress(), b1: emptyProgress(), b2: emptyProgress(), c1: emptyProgress() });
  it("a student with no starting level starts at B1, and B2 stays locked until all of B1 is finished", () => {
    expect(startLevel(undefined)).toBe("b1");
    expect(startLevel("zz")).toBe("b1");
    expect(startLevel("a2")).toBe("a2");
    expect(levelLock("b1", "b1", none())).toBeNull();
    expect(levelLock("b2", "b1", none())!.en).toBe("Finish B1 first");
    const almost = finishedB1();
    delete almost.checkpoint3;
    expect(levelLock("b2", "b1", { ...none(), b1: almost })!.en).toBe("Finish B1 first");
    expect(levelLock("b2", "b1", { ...none(), b1: finishedB1() })).toBeNull();
    expect(currentLevel("b1", none())).toBe("b1");
    expect(currentLevel("b1", { ...none(), b1: finishedB1() })).toBe("b2");
  });
  it("levels before the starting level are skipped but open; the one after waits for the one before", () => {
    expect(isSkipped("a1", "b1")).toBe(true);
    expect(isSkipped("b1", "b1")).toBe(false);
    expect(levelLock("a1", "b1", none())).toBeNull();
    if (openUnits("a1") > 0) { // holds once A1 has units; until then A1 can't hold anyone back (next test)
      expect(levelLock("a2", "a1", none())!.en).toBe("Finish A1 first");
      expect(levelLock("a2", "a1", none())!.uz).toBe("Avval A1 ni tugating");
    }
  });
  it("a starting level with no units yet doesn't trap the student", () => {
    expect(UNITS.a1).toHaveLength(18);
    expect(UNITS.a2).toHaveLength(18);
    expect(GRAMMAR_TITLES.a1).toHaveLength(18);
    expect(GRAMMAR_TITLES.a2).toHaveLength(18);
    if (openUnits("a1") === 0) expect(currentLevel("a1", none())).toBe(openUnits("a2") ? "a2" : "b1");
    if (openUnits("a1") === 0 && openUnits("a2") === 0) expect(levelLock("b1", "a1", none())).toBeNull();
  });
  it("each level has one state for the menu and home page", () => {
    expect(levelState("a1", "b1", none())).toBe(openUnits("a1") ? "skipped" : "soon");
    expect(levelState("b1", "b1", none())).toBe("current");
    expect(levelState("b2", "b1", none())).toBe("locked");
    expect(levelState("b1", "b1", { ...none(), b1: finishedB1() })).toBe("done");
    expect(levelState("b2", "b1", { ...none(), b1: finishedB1() })).toBe("current");
    expect(levelState("b1", "b2", none())).toBe("skipped");
  });
  it("the writing minimum rises unit by unit at A1 and A2, and stays fixed at B1/B2", () => {
    expect(minWords("a1", 1)).toBe(15);
    expect(minWords("a1", 18)).toBe(35);
    expect(minWords("a2", 1)).toBe(40);
    expect(minWords("a2", 18)).toBe(70);
    for (let u = 2; u <= 18; u++) expect(minWords("a1", u)).toBeGreaterThanOrEqual(minWords("a1", u - 1));
    for (const u of [1, 18]) expect(minWords("a1", u) % 5).toBe(0);
    expect(minWords("a2", 1)).toBeGreaterThan(minWords("a1", 18));
    expect(minWords("b1", 1)).toBe(75);
    expect(minWords("b1", 18)).toBe(MIN_WORDS.b1);
    expect(minWords("b2", 5)).toBe(MIN_WORDS.b2);
    expect(minWords("b1", 1)).toBeGreaterThan(minWords("a2", 18));
  });
  it("a short A1/A2 text needs fewer unit words than a B1 text", () => {
    expect(unitWordsNeeded("a1")).toBe(3);
    expect(unitWordsNeeded("a2")).toBe(4);
    expect(unitWordsNeeded("b1")).toBe(5);
    expect(unitWordsNeeded("b2")).toBe(5);
  });
});

describe("writing types", () => {
  it("every unit's writing type exists", () => {
    for (const lv of LEVEL_IDS) for (const u of UNITS[lv]) if (u.writing) expect(writingType(lv, u.writing.type), `${lv} unit ${u.n}`).toBeDefined();
  });
  it("a level's own type wins over B1's type of the same name (A1 story is the short A1 story)", () => {
    expect(writingType("a1", "story")?.name).toBe("A short story");
    expect(writingType("b1", "story")?.name).not.toBe("A short story");
  });
});
