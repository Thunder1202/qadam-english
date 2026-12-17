import { describe, it, expect } from "vitest";
import { isVerbWord, verbParts } from "./wordInfo";
import { B1 } from "@/data/b1";
import { B2 } from "@/data/b2";

describe("verb forms for word cards", () => {
  it("spots verbs by the Uzbek -moq ending", () => {
    expect(isVerbWord({ en: "inherit", uz: "meros qilib olmoq" })).toBe(true);
    expect(isVerbWord({ en: "dispose of", uz: "yoʻq qilmoq, tashlamoq" })).toBe(true);
    expect(isVerbWord({ en: "heritage", uz: "meros" })).toBe(false);
    expect(isVerbWord({ en: "distinctive", uz: "oʻziga xos" })).toBe(false);
  });
  it("gives V1 · V2 · V3 for regular, irregular and phrasal verbs", () => {
    expect(verbParts("inherit")).toEqual(["inherit", "inherited", "inherited"]);
    expect(verbParts("emigrate")).toEqual(["emigrate", "emigrated", "emigrated"]);
    expect(verbParts("bring up")).toEqual(["bring up", "brought up", "brought up"]);
    expect(verbParts("cut down on")).toEqual(["cut down on", "cut down on", "cut down on"]);
    expect(verbParts("get rid of")).toEqual(["get rid of", "got rid of", "got rid of"]);
    expect(verbParts("make a difference")).toEqual(["make a difference", "made a difference", "made a difference"]);
    expect(verbParts("ban")).toEqual(["ban", "banned", "banned"]);
    expect(verbParts("rely on")).toEqual(["rely on", "relied on", "relied on"]);
    expect(verbParts("toss and turn")).toEqual(["toss and turn", "tossed and turned", "tossed and turned"]);
    expect(verbParts("give up")).toEqual(["give up", "gave up", "given up"]);
  });
  it("spells the tricky ones right (British English)", () => {
    expect(verbParts("transmit")[1]).toBe("transmitted");
    expect(verbParts("deter")[1]).toBe("deterred");
    expect(verbParts("fulfil")[1]).toBe("fulfilled");
    expect(verbParts("fuel")[1]).toBe("fuelled");
    expect(verbParts("model behaviour")[1]).toBe("modelled behaviour");
    expect(verbParts("travel")[1]).toBe("travelled");
    expect(verbParts("reveal")[1]).toBe("revealed");
    expect(verbParts("foresee")).toEqual(["foresee", "foresaw", "foreseen"]);
    expect(verbParts("upsell")).toEqual(["upsell", "upsold", "upsold"]);
    expect(verbParts("grind to a halt")).toEqual(["grind to a halt", "ground to a halt", "ground to a halt"]);
    expect(verbParts("relay")[1]).toBe("relayed");
  });
  it("every verb in B1 and B2 gets three forms", () => {
    const verbs = [...B1, ...B2].flatMap(u => u.words ?? []).filter(isVerbWord);
    expect(verbs.length).toBeGreaterThan(200);
    for (const w of verbs) expect(verbParts(w.en), w.en).toHaveLength(3);
  });
});
