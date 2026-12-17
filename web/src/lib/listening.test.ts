import { describe, it, expect } from "vitest";
import { listenedPct, addPlayed } from "./listening";

describe("listenedPct", () => {
  it("counts only played time", () => expect(listenedPct([[0, 30]], 120)).toBe(25));
  it("a forward seek adds nothing", () => {
    let seg: [number, number][] = [];
    let last: number | null = null;
    for (const t of [0, 0.5, 1, 1.5, 2, 60, 60.5, 61]) ({ seg, last } = addPlayed(seg, last, t));
    expect(listenedPct(seg, 100)).toBe(3); // 0–2 and 60–61
  });
  it("replaying the same part doesn't count twice", () => expect(listenedPct([[0, 10], [5, 15], [0, 15]], 30)).toBe(50));
  it("never over 100, and 0 with no duration", () => {
    expect(listenedPct([[0, 200]], 100)).toBe(100);
    expect(listenedPct([[0, 10]], 0)).toBe(0);
  });
});
