import { describe, it, expect } from "vitest";
import { buildWordQuiz, sentenceWords, WORDS_PASS } from "./wordsQuiz";
import { B1 } from "@/data/b1";

const words = B1[0].words!;

describe("word quiz", () => {
  it("has 10 questions about 10 different words, half meaning-choice and half typing", () => {
    const q = buildWordQuiz(words, 7);
    expect(q).toHaveLength(10);
    expect(new Set(q.map(x => x.word.en)).size).toBe(10);
    expect(q.filter(x => x.kind === "meaning")).toHaveLength(5);
    expect(q.filter(x => x.kind === "spell")).toHaveLength(5);
  });
  it("meaning questions have 4 different options including the right one", () => {
    for (const x of buildWordQuiz(words, 3).filter(x => x.kind === "meaning")) {
      expect(x.options).toHaveLength(4);
      expect(new Set(x.options).size).toBe(4);
      expect(x.options).toContain(x.word.uz);
    }
  });
  it("a new round asks a different set", () => {
    const a = buildWordQuiz(words, 1).map(x => x.word.en).join();
    const b = buildWordQuiz(words, 2).map(x => x.word.en).join();
    expect(a).not.toBe(b);
  });
  it("pass mark is 9 of 10", () => expect(WORDS_PASS).toBe(9));
  it("sentence words: the 5 missed first, then others, always 5 different", () => {
    const missed = [words[3].en, words[7].en];
    const s = sentenceWords(words, missed, 4);
    expect(s).toHaveLength(5);
    expect(s.slice(0, 2).map(w => w.en)).toEqual(missed);
    expect(new Set(s.map(w => w.en)).size).toBe(5);
  });
});
