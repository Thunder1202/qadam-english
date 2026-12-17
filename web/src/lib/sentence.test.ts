import { describe, it, expect } from "vitest";
import { IRREGULAR_PAST } from "@/data/verbs";
import { B1 } from "@/data/b1";
import { checkSentence, wordForms } from "./sentence";

const go = { base: "go", forms: ["go", "goes", "going", "went", "gone"] };

describe("checkSentence (the student's own sentence with a new word)", () => {
  it("accepts a real sentence with any form of the word", () =>
    expect(checkSentence("We went to Samarkand last summer", go, ["I go to school."])).toEqual({ ok: true, reasons: [] }));
  it("too short and missing the word", () =>
    expect(checkSentence("I like it", go, []).reasons.sort()).toEqual(["missingWord", "tooShort"]));
  it("a copy of the example is rejected, even with other capitals and no dot", () =>
    expect(checkSentence("robots assist doctors in operations", { base: "assist", forms: ["assist"] }, ["Robots assist doctors in operations."]).reasons).toEqual(["copied"]));
  it("phrases count when all their words are there in order", () =>
    expect(checkSentence("My mum relies on me every single day", { base: "rely on", forms: wordForms("rely on") }, []).ok).toBe(true));
  it("'someone' in a phrase stands for any person", () =>
    expect(checkSentence("My cat keeps my grandma company at night", { base: "keep someone company", forms: wordForms("keep someone company") }, []).ok).toBe(true));
});

describe("wordForms", () => {
  it("makes regular forms", () => expect(wordForms("recognise")).toEqual(expect.arrayContaining(["recognise", "recognises", "recognised", "recognising"])));
  it("uses irregular past forms when given", () => expect(wordForms("take over", { take: ["took", "taken"] })).toEqual(expect.arrayContaining(["took over", "taken over", "takes over"])));
  it("y → ies/ied", () => expect(wordForms("rely")).toEqual(expect.arrayContaining(["relies", "relied", "relying"])));
});

describe("word forms the review found missing", () => {
  const ok = (s: string, w: string) => checkSentence(s, { base: w, forms: wordForms(w, IRREGULAR_PAST) }, []).ok;
  it("doubles the last consonant (spotted, getting, stopped, planning)", () => {
    expect(ok("Last night I spotted a strange light", "spot")).toBe(true);
    expect(ok("I am getting really tired of this", "get")).toBe(true);
    expect(wordForms("stop")).toEqual(expect.arrayContaining(["stopped", "stopping"]));
    expect(wordForms("visit")).toEqual(expect.arrayContaining(["visited", "visiting"]));
    expect(wordForms("visit")).not.toContain("visitted");
  });
  it("be and have: is, am, are, has", () => {
    expect(ok("Cotton is a raw material from our region", "raw materials")).toBe(true);
    expect(ok("My robot has a mind of its own today", "have a mind of its own")).toBe(true);
  });
  it("phrasal verbs change the first word with doubling (putting off)", () =>
    expect(ok("Stop putting off your homework every day", "put off")).toBe(true));
  it("phrases ending in a noun take a plural or singular", () =>
    expect(ok("We need a lot of raw material for this", "raw materials")).toBe(true));
});

describe("every unit example sentence passes its own word check", () => {
  it("units 1–12", () => {
    const bad = B1.slice(0, 12).flatMap(u => u.words!).filter(w =>
      checkSentence(w.ex, { base: w.en, forms: wordForms(w.en, IRREGULAR_PAST) }, []).reasons.includes("missingWord")).map(w => `${w.en}: ${w.ex}`);
    expect(bad).toEqual([]);
  });
});

describe("more phrase shapes (units 7–12)", () => {
  const ok = (s: string, w: string) => checkSentence(s, { base: w, forms: wordForms(w, IRREGULAR_PAST) }, []).ok;
  it("someone's stands for my / his / their / Ali's", () => {
    expect(ok("Don't talk about people behind their back", "behind someone's back")).toBe(true);
    expect(ok("They laughed at Ali behind Ali's back yesterday", "behind someone's back")).toBe(true);
    expect(ok("My friend was standing behind the door", "behind someone's back")).toBe(false);
  });
  it("two verbs joined by and both change: tossed and turned", () => {
    expect(ok("I tossed and turned all night long", "toss and turn")).toBe(true);
    expect(ok("He is tossing and turning in his bed", "toss and turn")).toBe(true);
  });
});
