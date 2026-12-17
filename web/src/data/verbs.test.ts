import { describe, it, expect } from "vitest";
import { VERBS, groupOf, IRREGULAR_PAST, splitForms } from "./verbs";

describe("irregular verbs", () => {
  it("has about 150 verbs, each once, in A–Z order", () => {
    expect(VERBS.length).toBeGreaterThanOrEqual(145);
    const bases = VERBS.map(v => v.v1);
    expect(new Set(bases).size).toBe(bases.length);
    expect(bases).toEqual(bases.slice().sort());
  });
  it("puts each verb in its group by its pattern", () => {
    expect(groupOf("cut", "cut", "cut")).toBe("AAA");
    expect(groupOf("come", "came", "come")).toBe("ABA");
    expect(groupOf("bring", "brought", "brought")).toBe("ABB");
    expect(groupOf("go", "went", "gone")).toBe("ABC");
    expect(groupOf("learn", "learnt / learned", "learnt / learned")).toBe("ABB");
  });
  it("gives past forms for checking sentences (take → took, taken)", () => {
    expect(IRREGULAR_PAST.take).toEqual(["took", "taken"]);
    expect(IRREGULAR_PAST.be).toEqual(["was", "were", "been"]);
  });
  it("splits double forms", () => expect(splitForms("burnt / burned")).toEqual(["burnt", "burned"]));
  it("no plain apostrophe in the Uzbek", () => expect(VERBS.filter(v => /[og]'/i.test(v.uz))).toEqual([]));
});
