import { describe, it, expect } from "vitest";
import { emptyProgress, unitLock, reviewLock, checkpointLock, unitDone, nextTodo, withStep, withReview, type Progress } from "./progress";

const pass = { passed: true, score: 10, total: 10, tries: 1, at: 1 };
const all4 = (p: Progress, n: number) =>
  (["grammar", "words", "listen", "writing"] as const).reduce((acc, s) => withStep(acc, n, s, pass), p);

describe("strict order", () => {
  it("unit 1 is always open", () => expect(unitLock(emptyProgress(), 1)).toBeNull());

  it("unit 2 stays locked until every step of unit 1 is passed, and says which one", () => {
    let p = emptyProgress();
    p = withStep(p, 1, "grammar", pass); p = withStep(p, 1, "words", pass); p = withStep(p, 1, "listen", pass);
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

  it("units 7–18 say coming soon", () => expect(unitLock(emptyProgress(), 7)!.en).toBe("Coming soon"));

  it("nextTodo points at the first unfinished step, Grammar first", () => {
    let p = emptyProgress();
    expect(nextTodo(p)).toEqual({ kind: "step", unit: 1, step: "grammar" });
    p = withStep(p, 1, "grammar", pass);
    expect(nextTodo(p)).toEqual({ kind: "step", unit: 1, step: "words" });
    p = [1, 2, 3].reduce(all4, emptyProgress());
    expect(nextTodo(p)).toEqual({ kind: "review", n: 1 });
  });
});
