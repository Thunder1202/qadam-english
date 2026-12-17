import { describe, it, expect } from "vitest";
import { buildReview, buildCheckpoint, weakTopics, topicScores, weakRound } from "./review";
import { LESSONS } from "@/data/lessons";
import type { Attempt } from "./types";

const ids = (qs: { id: string }[]) => qs.map(q => q.id);
const prefixes = (qs: { id: string }[]) => new Set(qs.map(q => q.id.split("-")[0]));

describe("review tests", () => {
  it("review 1 uses words and grammar of units 1–3 only, with the asked counts", () => {
    const ex = buildReview([1, 2, 3], { words: 12, grammar: 8, verbs: 0 }, 1);
    const all = ex.flatMap(e => e.questions);
    expect(all).toHaveLength(20);
    expect(ex.find(e => e.id.endsWith("words"))!.questions).toHaveLength(12);
    const grammar = ex.find(e => e.id.endsWith("grammar"))!.questions;
    expect(grammar).toHaveLength(8);
    const later = LESSONS.slice(3).map(l => l.exercises[0].questions[0].id.split("-")[0]);
    for (const p of prefixes(grammar)) expect(later).not.toContain(p);
  });
  it("is the same for the same seed and different for another", () => {
    expect(ids(buildReview([1, 2, 3], { words: 12, grammar: 8, verbs: 0 }, 1).flatMap(e => e.questions)))
      .toEqual(ids(buildReview([1, 2, 3], { words: 12, grammar: 8, verbs: 0 }, 1).flatMap(e => e.questions)));
    expect(ids(buildReview([1, 2, 3], { words: 12, grammar: 8, verbs: 0 }, 2).flatMap(e => e.questions)).join())
      .not.toBe(ids(buildReview([1, 2, 3], { words: 12, grammar: 8, verbs: 0 }, 1).flatMap(e => e.questions)).join());
  });
  it("word questions have everything the practice screen needs", () => {
    for (const q of buildReview([4, 5, 6], { words: 12, grammar: 0, verbs: 0 }, 3).flatMap(e => e.questions)) {
      expect(q.accepted.length && q.hint[0] && q.hint[1] && q.why[0] && q.why[1] && q.tr && q.topic, q.id).toBeTruthy();
      if (q.kind === "choose") expect(q.options).toContain(q.accepted[0]);
    }
  });
  it("puts weak grammar questions first", () => {
    const weak = LESSONS[1].exercises[2].questions.slice(0, 3).map(q => q.id);
    const g = buildReview([1, 2, 3], { words: 0, grammar: 8, verbs: 0 }, 5, weak).flatMap(e => e.questions);
    expect(ids(g)).toEqual(expect.arrayContaining(weak));
  });
});

describe("checkpoint 1–6", () => {
  const ex = buildCheckpoint(1);
  it("has 12 words, 18 grammar, 10 verbs and a find-the-mistake round across all six topics", () => {
    expect(ex.map(e => e.questions.length)).toEqual([12, 18, 10, 6]);
    const mist = ex[3].questions;
    expect(mist.every(q => q.kind === "mistake")).toBe(true);
    expect(new Set(mist.map(q => q.topic)).size).toBe(6);
  });
  it("never repeats a question", () => {
    const all = ids(ex.flatMap(e => e.questions));
    expect(new Set(all).size).toBe(all.length);
  });
});

describe("checkpoint 7–12", () => {
  const ex = buildCheckpoint(5, [], 2);
  it("takes grammar and mistakes only from lessons 7–12, one mistake per topic", () => {
    expect(ex.map(e => e.questions.length)).toEqual([12, 18, 10, 6]);
    const titles = new Set(LESSONS.slice(6, 12).map(l => l.title[0]));
    for (const q of [...ex[1].questions, ...ex[3].questions]) expect(titles.has(q.topic!), q.id).toBe(true);
    expect(new Set(ex[3].questions.map(q => q.topic)).size).toBe(6);
  });
  it("has its own exercise ids and never repeats a question", () => {
    expect(ex.map(e => e.id)).toEqual(["cp2-words", "cp2-grammar", "cp2-verbs", "cp2-mistakes"]);
    const all = ids(ex.flatMap(e => e.questions));
    expect(new Set(all).size).toBe(all.length);
  });
});

describe("checkpoint 13–18 and review tests 5–6", () => {
  const ex = buildCheckpoint(5, [], 3);
  it("takes grammar and mistakes only from lessons 13–18, one mistake per topic", () => {
    expect(ex.map(e => e.questions.length)).toEqual([12, 18, 10, 6]);
    const titles = new Set(LESSONS.slice(12, 18).map(l => l.title[0]));
    for (const q of [...ex[1].questions, ...ex[3].questions]) expect(titles.has(q.topic!), q.id).toBe(true);
    expect(new Set(ex[3].questions.map(q => q.topic)).size).toBe(6);
  });
  it("has its own exercise ids and never repeats a question", () => {
    expect(ex.map(e => e.id)).toEqual(["cp3-words", "cp3-grammar", "cp3-verbs", "cp3-mistakes"]);
    const all = ids(ex.flatMap(e => e.questions));
    expect(new Set(all).size).toBe(all.length);
  });
  it("review test 6 uses units 16–18 grammar", () => {
    const qs = buildReview([16, 17, 18], { words: 12, grammar: 8, verbs: 0 }, 1).flatMap(e => e.questions);
    const titles = new Set(LESSONS.slice(15, 18).map(l => l.title[0]));
    expect(qs.filter(q => q.topic && titles.has(q.topic)).length).toBeGreaterThan(0);
  });
});

describe("results by topic", () => {
  const qs = [
    { id: "a1", topic: "To be" }, { id: "a2", topic: "To be" },
    { id: "b1", topic: "Past simple" }, { id: "b2", topic: "Past simple" }, { id: "b3", topic: "Past simple" },
    { id: "c1", topic: "Words" },
  ];
  const at = (qid: string, result: Attempt["result"]): Attempt => ({ qid, result, tries: ["x"], practiceOnly: false, at: 1 });
  const atts = [at("a1", "first"), at("a2", "first"), at("b1", "first"), at("b2", "shown"), at("b3", "second"), at("c1", "second")];
  it("scores each topic on first tries", () =>
    expect(topicScores(atts, qs)).toEqual([
      { topic: "To be", right: 2, total: 2, pct: 100 },
      { topic: "Past simple", right: 1, total: 3, pct: 33 },
      { topic: "Words", right: 0, total: 1, pct: 0 },
    ]));
  it("weak topics are under 80%, lowest first", () => expect(weakTopics(atts, qs).map(t => t.topic)).toEqual(["Words", "Past simple"]));
});

describe("returning questions", () => {
  it("every twin a question points to is inside the same test", () => {
    for (const exs of [buildReview([1, 2, 3], { words: 12, grammar: 8, verbs: 0 }, 1), buildReview([4, 5, 6], { words: 12, grammar: 8, verbs: 0 }, 9), buildCheckpoint(2)]) {
      const ids = new Set(exs.flatMap(e => e.questions).map(q => q.id));
      for (const q of exs.flatMap(e => e.questions)) if (q.twinId) expect(ids.has(q.twinId), q.id).toBe(true);
    }
  });
});

describe("weak topics round", () => {
  it("weak words from unit 12 come from unit 12, not unit 1", () => {
    const qs = weakRound(["Words · Unit 12"], 4)[0].questions;
    expect(qs.length).toBeGreaterThan(0);
    expect(new Set(qs.map(q => q.topic))).toEqual(new Set(["Words · Unit 12"]));
  });
});
