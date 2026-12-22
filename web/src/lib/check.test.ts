import { describe, it, expect } from "vitest";
import { isRight, normalize } from "./check";

const S = ["She didn't go to school."];

describe("fair answer checking", () => {
  it("accepts a curly apostrophe and no capital", () => expect(isRight("she didn’t go to school", S)).toBe(true));
  it("accepts didnt without the apostrophe", () => expect(isRight("She didnt go to school", S)).toBe(true));
  it("accepts the full form, double spaces and a stray question mark", () => expect(isRight("She did not  go to school?", S)).toBe(true));
  it("rejects a wrong verb form", () => expect(isRight("She goed to school.", ["She went to school."])).toBe(false));
  it("rejects an empty answer", () => expect(isRight("", ["x"])).toBe(false));
  it("rejects only spaces and punctuation", () => expect(isRight(" .? ", ["x"])).toBe(false));
  it("accepts any listed variant", () =>
    expect(isRight("Yesterday I read a book", ["I read a book yesterday.", "Yesterday I read a book."])).toBe(true));
  it("word order still matters", () => expect(isRight("I yesterday read a book", ["I read a book yesterday."])).toBe(false));
  it("spelling still matters", () => expect(isRight("studyed", ["studied"])).toBe(false));

  it.each([
    ["don't", "do not"], ["doesn't", "does not"], ["wasn't", "was not"], ["weren't", "were not"],
    ["isn't", "is not"], ["aren't", "are not"], ["can't", "cannot"], ["can not", "cannot"],
    ["won't", "will not"], ["I'm", "I am"], ["they're", "they are"], ["we've", "we have"], ["you'll", "you will"],
  ])("%s equals %s", (short, full) => expect(normalize(short)).toBe(normalize(full)));

  it("he's matches he is (the forms students meet in lessons 1–6)", () => expect(isRight("He's tired", ["He is tired."])).toBe(true));
  it("keeps a possessive 's as a word", () => expect(isRight("Aziz's book", ["Aziz's book"])).toBe(true));

  it("'s and 'd are read as has / had / would where that fits", () => {
    expect(isRight("She's never flown", ["She has never flown"])).toBe(true);
    expect(isRight("If I'd known, I'd have come", ["If I had known, I would have come"])).toBe(true);
    expect(isRight("I'd known", ["I had known"])).toBe(true);
    expect(isRight("I'd like tea", ["I would like tea"])).toBe(true);
    expect(isRight("She's a cat", ["She has a cat"])).toBe(false);
    expect(isRight("She is seen it", ["She has seen it"])).toBe(false);
  });
  it("American spelling equals British spelling", () => {
    expect(isRight("I realized my favorite color", ["I realised my favourite colour"])).toBe(true);
    expect(isRight("They traveled", ["They travelled"])).toBe(true);
  });
  it("translations: mother = mum, 6 = six o'clock, aka = older brother (never younger)", () => {
    const q = { kind: "translate" as const, prompt: "Akam soat oltida keladi." };
    const ok = ["My brother comes at six o'clock."];
    expect(isRight("My older brother comes at 6", ok, q)).toBe(true);
    expect(isRight("My little brother comes at 6", ok, q)).toBe(false);
    expect(isRight("My mother cooks", ["My mum cooks."], { kind: "translate", prompt: "Onam pishiradi." })).toBe(true);
    expect(isRight("mother", ["mum"])).toBe(false);
  });
});
