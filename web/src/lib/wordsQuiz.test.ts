import { describe, it, expect } from "vitest";
import { buildWordQuiz, sentenceTasks, sentenceWords, pastAnswers, WORDS_PASS } from "./wordsQuiz";
import { isVerbWord } from "./wordInfo";
import { B1 } from "@/data/b1";

const words = B1[0].words!;

describe("word quiz", () => {
  it("has 10 questions about 10 different words: 4 meaning, 4 spelling, 2 past forms of verbs", () => {
    const q = buildWordQuiz(words, 7);
    expect(q).toHaveLength(10);
    expect(new Set(q.map(x => x.word.en)).size).toBe(10);
    expect(q.filter(x => x.kind === "meaning")).toHaveLength(4);
    expect(q.filter(x => x.kind === "spell")).toHaveLength(4);
    const past = q.filter(x => x.kind === "past");
    expect(past).toHaveLength(2);
    for (const x of past) expect(isVerbWord(x.word)).toBe(true);
  });
  it("the past form answer is V2, and both spellings count when there are two", () => {
    expect(pastAnswers({ en: "bring up", uz: "tarbiyalamoq", ex: "" })).toEqual(["brought up"]);
    expect(pastAnswers({ en: "burn out", uz: "charchab qolmoq", ex: "" })).toEqual(["burnt out", "burned out"]);
  });
  it("with fewer than 2 verbs, the rest are meaning and spelling questions", () => {
    const nouns = words.filter(w => !isVerbWord(w));
    const q = buildWordQuiz(nouns, 3);
    expect(q).toHaveLength(10);
    expect(q.filter(x => x.kind === "past")).toHaveLength(0);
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
  it("sentences written before the word list changed still count, in the same five places", () => {
    const written = ["inherit", "trace", "heritage", "originate", "reveal"].map(word => ({ word, text: "x" }));
    expect(sentenceTasks(words, [], 1, written).map(w => w.en).sort()).toEqual(written.map(s => s.word).sort());
    const two = sentenceTasks(words, [], 1, written.slice(0, 2));
    expect(two).toHaveLength(5);
    expect(two.slice(0, 2).map(w => w.en)).toEqual(["inherit", "trace"]);
    const base = sentenceWords(words, [], 1);
    expect(sentenceTasks(words, [], 1, [{ word: base[2].en, text: "x" }])).toEqual(base); // order doesn't jump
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
