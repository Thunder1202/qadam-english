import { describe, it, expect } from "vitest";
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
