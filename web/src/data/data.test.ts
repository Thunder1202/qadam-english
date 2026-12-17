import { describe, it, expect } from "vitest";
import { findDemoUser, DEMO_USERS } from "./demo";
import { LEVELS } from "./levels";
import { B1 } from "./b1";

describe("demo users", () => {
  it("finds the supervisor code case-insensitively, ignoring spaces", () =>
    expect(findDemoUser(" qd-supv ")).toMatchObject({ role: "supervisor" }));
  it("finds a student", () => expect(findDemoUser("QD-AZIZ")).toMatchObject({ role: "student", name: "Aziz" }));
  it("rejects an unknown code", () => expect(findDemoUser("nope")).toBeNull());
  it("has no real people: only the agreed demo names", () =>
    expect(DEMO_USERS.map(u => u.name).sort()).toEqual(["Aziz", "Javohir", "Malika", "Supervisor"]));
});

describe("levels and B1 content", () => {
  it("lists the 8 levels in order, only B1 and B2 open", () => {
    expect(LEVELS.map(l => l.code)).toEqual(["A1", "A2", "B1", "B2", "C1", "C2", "Pre-IELTS", "IELTS"]);
    expect(LEVELS.filter(l => l.status !== "soon").map(l => l.code)).toEqual(["B1", "B2"]);
  });
  it("has 18 B1 units, 1–12 complete with 25 words, listening and Uzbek writing prompt", () => {
    expect(B1).toHaveLength(18);
    for (const u of B1.slice(0, 12)) {
      expect(u.open).toBe(true);
      expect(u.words).toHaveLength(25);
      expect(u.listen?.questions.length).toBeGreaterThan(0);
      expect(u.writing?.promptUz.length).toBeGreaterThan(20);
      expect(u.listen?.mp3, `unit ${u.n} audio`).toMatch(/^https:\/\/downloads\.bbc\.co\.uk\/.+\.mp3$/);
      expect(u.listen?.mp3).not.toContain("/null");
    }
    expect(B1.slice(12).every(u => !u.open)).toBe(true);
  });
  it("no plain apostrophe inside Uzbek oʻ/gʻ", () => {
    const uz = B1.flatMap(u => [...(u.words ?? []).map(w => w.uz), u.writing?.promptUz ?? "", ...(u.listen?.words ?? []).map(w => w.uz)]);
    expect(uz.filter(s => /[og]'/i.test(s))).toEqual([]);
  });
});
