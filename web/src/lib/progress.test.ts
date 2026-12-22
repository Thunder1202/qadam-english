import { describe, it, expect } from "vitest";
import { READING_SINCE, missingStep, OPEN_UNITS, checkpointName, emptyProgress, unitLock, reviewLock, checkpointLock, checkpointResult, unitDone, nextTodo, withStep, withReview, withCheckpoint, type Progress } from "./progress";

const pass = { passed: true, score: 10, total: 10, tries: 1, at: 1 };
const all4 = (p: Progress, n: number) =>
  (["grammar", "words", "listen", "writing"] as const).reduce((acc, s) => withStep(acc, n, s, pass), p);

describe("strict order", () => {
  it("unit 1 is always open", () => expect(unitLock(emptyProgress(), 1)).toBeNull());

  it("unit 2 stays locked until every step of unit 1 is passed, and says which one", () => {
    let p = emptyProgress();
    p = withStep(p, 1, "grammar", pass); p = withStep(p, 1, "words", pass); p = withStep(p, 1, "read", pass); p = withStep(p, 1, "listen", pass);
    const lock = unitLock(p, 2)!;
    expect(lock.en).toBe("Finish Writing in Unit 1 first");
    expect(lock.uz).toBe("Avval 1-unitdagi Writing ni tugating");
    p = withStep(p, 1, "writing", pass);
    expect(unitLock(p, 2)).toBeNull();
  });

  it("a failed step does not count as passed", () => {
    let p = emptyProgress();
    for (const s of ["grammar", "words", "listen"] as const) p = withStep(p, 1, s, pass);
    p = withStep(p, 1, "writing", { ...pass, passed: false });
    expect(unitDone(p, 1)).toBe(false);
  });

  it("a later failed retry never undoes a pass", () => {
    let p = all4(emptyProgress(), 1);
    p = withStep(p, 1, "grammar", { ...pass, passed: false, tries: 2 });
    expect(unitDone(p, 1)).toBe(true);
  });

  it("unit 4 stays locked until review test 1 is passed", () => {
    let p = [1, 2, 3].reduce(all4, emptyProgress());
    expect(unitLock(p, 4)!.en).toBe("Pass Review test 1 first");
    p = withReview(p, 1, pass);
    expect(unitLock(p, 4)).toBeNull();
  });

  it("review test 1 needs units 1–3 done; review 2 needs units 4–6", () => {
    const p = [1, 2].reduce(all4, emptyProgress());
    expect(reviewLock(p, 1)!.en).toBe("Finish Unit 3 first");
    expect(reviewLock([1, 2, 3].reduce(all4, emptyProgress()), 1)).toBeNull();
  });

  it("the checkpoint opens only after review test 2", () => {
    let p = [1, 2, 3, 4, 5, 6].reduce(all4, withReview(emptyProgress(), 1, pass));
    expect(checkpointLock(p)!.en).toBe("Pass Review test 2 first");
    p = withReview(p, 2, pass);
    expect(checkpointLock(p)).toBeNull();
  });

  it("all 18 units are open in order; there is no unit 19", () => {
    expect(OPEN_UNITS).toBe(18);
    expect(unitLock(emptyProgress(), 13)!.en).not.toBe("Coming soon");
    expect(unitLock(emptyProgress(), 19)!.en).toBe("Coming soon");
  });

  it("unit 13 stays locked until the units 7–12 checkpoint; reviews 5 and 6 follow units 15 and 18", () => {
    let p = [7, 8, 9, 10, 11, 12].reduce(all4, withReview(emptyProgress(), 4, pass));
    expect(unitLock(p, 13)!.en).toBe("Pass the Units 7–12 checkpoint first");
    p = withCheckpoint(p, pass, 2);
    expect(unitLock(p, 13)).toBeNull();
    p = [13, 14, 15].reduce(all4, p);
    expect(unitLock(p, 16)!.en).toBe("Pass Review test 5 first");
    expect(reviewLock(p, 6)!.en).toBe("Finish Unit 16 first");
    expect(checkpointLock(p, 3)!.en).toBe("Pass Review test 6 first");
    expect(checkpointName(3)).toBe("Units 13–18 checkpoint");
  });

  it("unit 7 stays locked until the units 1–6 checkpoint is passed", () => {
    let p = [1, 2, 3, 4, 5, 6].reduce(all4, withReview(withReview(emptyProgress(), 1, pass), 2, pass));
    expect(unitLock(p, 7)!.en).toBe("Pass the Units 1–6 checkpoint first");
    p = withCheckpoint(p, pass, 1);
    expect(unitLock(p, 7)).toBeNull();
  });

  it("review tests 3 and 4 follow units 9 and 12; checkpoint 2 opens after review test 4", () => {
    let p = [7, 8].reduce(all4, emptyProgress());
    expect(reviewLock(p, 3)!.en).toBe("Finish Unit 9 first");
    p = all4(p, 9);
    expect(reviewLock(p, 3)).toBeNull();
    expect(unitLock(p, 10)!.en).toBe("Pass Review test 3 first");
    expect(checkpointLock(p, 2)!.en).toBe("Pass Review test 4 first");
    p = withReview(p, 4, pass);
    expect(checkpointLock(p, 2)).toBeNull();
  });

  it("checkpoint 1 is read from where older progress keeps it; checkpoint 2 has its own place", () => {
    const old: Progress = { ...emptyProgress(), checkpoint: pass };
    expect(checkpointResult(old, 1)?.passed).toBe(true);
    expect(checkpointResult(old, 2)).toBeUndefined();
    const p = withCheckpoint(old, { ...pass, score: 7 }, 2);
    expect(checkpointResult(p, 2)?.score).toBe(7);
    expect(checkpointResult(p, 1)?.score).toBe(10);
    expect(checkpointResult(withCheckpoint(p, { ...pass, passed: false, tries: 3 }, 2), 2)?.passed).toBe(true);
  });

  it("nextTodo: review 2 → checkpoint 1 → unit 7 … checkpoint 2 → unit 13 … checkpoint 3 → done", () => {
    let p = [1, 2, 3, 4, 5, 6].reduce(all4, withReview(emptyProgress(), 1, pass));
    expect(nextTodo(p)).toEqual({ kind: "review", n: 2 });
    p = withReview(p, 2, pass);
    expect(nextTodo(p)).toEqual({ kind: "checkpoint", n: 1 });
    p = withCheckpoint(p, pass, 1);
    expect(nextTodo(p)).toEqual({ kind: "step", unit: 7, step: "grammar" });
    p = [7, 8, 9, 10, 11, 12].reduce(all4, withReview(p, 3, pass));
    expect(nextTodo(p)).toEqual({ kind: "review", n: 4 });
    p = withReview(p, 4, pass);
    expect(nextTodo(p)).toEqual({ kind: "checkpoint", n: 2 });
    p = withCheckpoint(p, pass, 2);
    expect(nextTodo(p)).toEqual({ kind: "step", unit: 13, step: "grammar" });
    p = [13, 14, 15, 16, 17, 18].reduce(all4, withReview(p, 5, pass));
    expect(nextTodo(p)).toEqual({ kind: "review", n: 6 });
    p = withReview(p, 6, pass);
    expect(nextTodo(p)).toEqual({ kind: "checkpoint", n: 3 });
    p = withCheckpoint(p, pass, 3);
    expect(nextTodo(p)).toEqual({ kind: "done" });
    expect(checkpointResult(p, 3)?.passed).toBe(true);
    expect(checkpointResult(p, 2)?.passed).toBe(true);
  });

  it("nextTodo points at the first unfinished step, Grammar first", () => {
    let p = emptyProgress();
    expect(nextTodo(p)).toEqual({ kind: "step", unit: 1, step: "grammar" });
    p = withStep(p, 1, "grammar", pass);
    expect(nextTodo(p)).toEqual({ kind: "step", unit: 1, step: "words" });
    p = [1, 2, 3].reduce(all4, emptyProgress());
    expect(nextTodo(p)).toEqual({ kind: "review", n: 1 });
  });
});

describe("Reading, added later", () => {
  const at = (t: number) => ({ ...pass, at: t });
  const four = (t: number) => (["grammar", "words", "listen", "writing"] as const).reduce((acc, s) => withStep(acc, 1, s, at(t)), emptyProgress());
  const before = READING_SINCE - 1000, after = READING_SINCE + 1000;

  it("never locks a unit that was finished before Reading existed", () => {
    expect(unitDone(four(before), 1)).toBe(true);
    expect(unitLock(four(before), 2)).toBeNull();
    expect(nextTodo(four(before))).toEqual({ kind: "step", unit: 2, step: "grammar" });
  });
  it("still holds after an old step is practised and passed again", () => {
    const p = withStep(four(before), 1, "words", at(after));
    expect(p.units[1].words!.first).toBe(before);
    expect(unitDone(p, 1)).toBe(true);
  });
  it("is needed in every unit finished from now on", () => {
    expect(missingStep(four(after), 1)).toBe("read");
    expect(unitLock(four(after), 2)!.en).toBe("Finish Reading in Unit 1 first");
    expect(unitDone(withStep(four(after), 1, "read", at(after)), 1)).toBe(true);
  });
  it("is needed when the unit was only partly finished before", () => {
    const p = withStep(four(before), 1, "writing", { ...at(before), passed: false });
    expect(missingStep(withStep(emptyProgress(), 1, "words", at(before)), 1)).toBe("grammar");
    expect(unitDone(p, 1)).toBe(true); // a pass is never undone
  });
  it("never locks a unit again once the next one was started", () => {
    expect(unitDone(withStep(four(after), 2, "grammar", { ...at(after), passed: false }), 1)).toBe(true);
  });
});
