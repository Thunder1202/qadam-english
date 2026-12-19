import { describe, it, expect } from "vitest";
import { usedUnitWords, writingReady, MIN_UNIT_WORDS } from "./writing";

const words = [{ en: "inherit" }, { en: "be named after" }, { en: "nickname" }, { en: "rely on" }, { en: "take over" }, { en: "ancestor" }];

describe("unit words in a writing", () => {
  it("finds any form of each word, once", () =>
    expect(usedUnitWords("I inherited it. My nicknames are funny. We relied on him and he took over. Nickname!", words).sort())
      .toEqual(["inherit", "nickname", "rely on", "take over"]));
  it("needs the minimum words AND 5 unit words", () => {
    expect(MIN_UNIT_WORDS).toBe(5);
    const five = "inherit, was named after, nickname, rely on, ancestors ";
    expect(writingReady(five + "word ".repeat(100), words, 100)).toMatchObject({ ready: true });
    expect(writingReady(five + "word ".repeat(40), words, 100)).toMatchObject({ ready: false, need: { words: expect.any(Number) } });
    expect(writingReady("word ".repeat(120) + "inherit", words, 100)).toMatchObject({ ready: false, need: { unitWords: 4 } });
  });
  it("takes a smaller unit-word minimum for short A1 texts", () => {
    const ws = [{ en: "name" }, { en: "friend" }, { en: "country" }, { en: "city" }];
    const text = "My name is Aziz. My friend is Bobur. Our country is Uzbekistan and it is nice.";
    expect(writingReady(text, ws, 15).ready).toBe(false);
    expect(writingReady(text, ws, 15, 3).ready).toBe(true);
  });
});
