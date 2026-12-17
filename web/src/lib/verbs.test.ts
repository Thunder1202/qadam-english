import { describe, it, expect } from "vitest";
import { verbDrill, verbGroup, pickDrillVerbs } from "./verbs";
import { VERBS } from "@/data/verbs";
import { isRight } from "./check";

const v = (b: string) => VERBS.find(x => x.v1 === b)!;

describe("irregular verbs drill", () => {
  it("groups: cut AAA, come ABA, buy ABB, go ABC", () => {
    expect(["cut", "come", "buy", "go"].map(b => verbGroup(v(b)))).toEqual(["AAA", "ABA", "ABB", "ABC"]);
  });
  it("every verb has v1, v2, v3, uz", () => {
    for (const x of VERBS) expect(x.v1 && x.v2 && x.v3 && x.uz, x.v1).toBeTruthy();
  });
  it("v2 drill: one question per verb, accepting every variant", () => {
    const qs = verbDrill([v("learn"), v("be")], "v2");
    expect(qs).toHaveLength(2);
    expect(isRight("learnt", qs[0].accepted) && isRight("learned", qs[0].accepted)).toBe(true);
    expect(isRight("was", qs[1].accepted) && isRight("were", qs[1].accepted)).toBe(true);
    expect(isRight("been", qs[1].accepted)).toBe(false);
  });
  it("both: V2 and V3 together, commas or spaces", () => {
    const [q] = verbDrill([v("go")], "both");
    expect(isRight("went, gone", q.accepted)).toBe(true);
    expect(isRight("went gone", q.accepted)).toBe(true);
    expect(isRight("gone went", q.accepted)).toBe(false);
  });
  it("the why shows V1 – V2 – V3 and the Uzbek; the hint does not give it away", () => {
    const [q] = verbDrill([v("go")], "v3");
    expect(q.why[0]).toContain("go – went – gone");
    expect(q.hint[0]).not.toContain("gone");
    expect(q.tr).toBe(v("go").uz);
  });
  it("picks unlearned verbs first", () => {
    const learned = VERBS.slice(0, 140).map(x => x.v1);
    const pick = pickDrillVerbs(VERBS, learned, 10, 1);
    expect(pick.every(x => !learned.includes(x.v1))).toBe(true);
  });
});
