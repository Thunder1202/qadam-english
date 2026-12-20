import { describe, it, expect } from "vitest";
import { listenedPct, addPlayed, listenSource } from "./listening";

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


describe("listenSource names where a listening comes from, from its page", () => {
  it("BBC 6 Minute English, BBC Real Easy English, VOA, TED, TED-Ed, YouTube", () => {
    expect(listenSource("https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2022/ep-220331")).toEqual({ name: "BBC 6 Minute English", site: "BBC", kind: "episode" });
    expect(listenSource("https://www.bbc.co.uk/learningenglish/english/features/real-easy-english/250718")).toEqual({ name: "BBC Real Easy English", site: "BBC", kind: "episode" });
    expect(listenSource("https://learningenglish.voanews.com/a/7012345.html")).toEqual({ name: "VOA Learning English", site: "VOA", kind: "episode" });
    expect(listenSource("https://www.ted.com/talks/angela_lee_duckworth_grit")).toEqual({ name: "TED", site: "TED", kind: "talk" });
    expect(listenSource("https://ed.ted.com/lessons/the-silk-road")).toEqual({ name: "TED-Ed", site: "TED-Ed", kind: "video" });
    expect(listenSource("https://www.youtube.com/watch?v=abc")).toEqual({ name: "YouTube", site: "YouTube", kind: "video" });
  });
});
