import { describe, it, expect } from "vitest";
import { placementResult, PART_PASS } from "./placement";
import { PLACEMENT } from "@/data/placement";
import { isRight } from "./check";

describe("level test scoring", () => {
  it("suggests the highest part passed in a row from A1", () => {
    expect(placementResult([8, 6, 3, 1]).suggest).toBe("a2");
    expect(placementResult([5, 8, 8, 8]).suggest).toBe("a1"); // failed A1: start at the beginning
    expect(placementResult([8, 8, 6, 2]).suggest).toBe("b1");
    expect(PART_PASS).toBe(6);
  });
  it("passing everything suggests B2 and says the Supervisor may move them to C1", () => {
    const r = placementResult([8, 8, 8, 8]);
    expect(r.suggest).toBe("b2");
    expect(r.note).toMatch(/may move you to C1/);
  });
  it("keeps each part's score", () => {
    expect(placementResult([8, 6, 3, 1]).parts).toEqual([8, 6, 3, 1]);
  });
});

describe("level test questions", () => {
  it("has 4 parts of 8, unique ids, each with an Uzbek translation", () => {
    expect(PLACEMENT).toHaveLength(32);
    for (const part of [1, 2, 3, 4]) expect(PLACEMENT.filter(q => q.part === part), `part ${part}`).toHaveLength(8);
    expect(new Set(PLACEMENT.map(q => q.id)).size).toBe(32);
    for (const q of PLACEMENT) expect(q.tr.length, q.id).toBeGreaterThan(3);
  });
  it("lists parts in order, easy to hard", () => {
    expect(PLACEMENT.map(q => q.part)).toEqual([...PLACEMENT.map(q => q.part)].sort());
  });
  it("every choose question offers a right answer; at least 3 typed answers per part", () => {
    for (const q of PLACEMENT.filter(x => x.kind === "choose")) expect(q.options!.some(o => isRight(o, q.accepted)), q.id).toBe(true);
    for (const part of [1, 2, 3, 4]) expect(PLACEMENT.filter(q => q.part === part && q.kind !== "choose" && q.kind !== "rightwrong").length, `part ${part}`).toBeGreaterThanOrEqual(3);
  });
  it("each part has a short reading with 2 questions", () => {
    for (const part of [1, 2, 3, 4]) expect(PLACEMENT.filter(q => q.part === part && q.text).length, `part ${part}`).toBe(2);
  });
  it("uses ʻ and ʼ in Uzbek, never a plain apostrophe after o or g", () => {
    for (const q of PLACEMENT) expect(/[og]'/i.test(q.tr), q.id).toBe(false);
  });
});
