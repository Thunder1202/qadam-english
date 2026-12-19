import { describe, it, expect } from "vitest";
import { knownShare, baseForms } from "./levelfit";

const known = new Set(["he", "she", "play", "football", "go", "home", "the", "child", "be", "run", "in", "live", "happy", "big", "watch", "tv", "every", "day"]);

describe("known words (the 95% rule)", () => {
  it("counts a word as known in any of its forms", () => {
    expect(baseForms("plays")).toContain("play");
    expect(baseForms("watches")).toContain("watch");
    expect(baseForms("running")).toContain("run");
    expect(baseForms("lived")).toContain("live");
    expect(baseForms("went")).toContain("go");
    expect(baseForms("children")).toContain("child");
    expect(baseForms("bigger")).toContain("big");
    expect(baseForms("happiest")).toContain("happy");
    expect(knownShare("He plays football every day.", known).share).toBe(1);
    expect(knownShare("She went home.", known).share).toBe(1);
  });
  it("treats names, numbers and contractions as known", () => {
    expect(knownShare("Aziz lives in Tashkent.", known).share).toBe(1);
    expect(knownShare("She's 12.", known).share).toBe(1);
  });
  it("reads can't, cannot and won't as can and will", () => {
    const k = new Set(["i", "can", "will", "swim", "he"]);
    expect(knownShare("I can't swim. He cannot swim. I won't swim.", k).unknown).toEqual([]);
  });
  it("reads 1st, 22nd, 3rd and 5th as numbers", () => {
    expect(knownShare("It's on 1st, 22nd, 3rd or 5th May.", new Set(["it", "is", "on", "or", "may"])).unknown).toEqual([]);
  });
  it("lists the unknown words", () => {
    const r = knownShare("The children are running in the garden.", known);
    expect(r.unknown).toEqual(["garden"]);
    expect(r.share).toBeCloseTo(6 / 7);
  });
});
