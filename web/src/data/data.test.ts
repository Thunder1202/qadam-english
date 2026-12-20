import { describe, it, expect } from "vitest";
import { findDemoUser, DEMO_USERS } from "./demo";
import { LEVELS } from "./levels";
import { B1, WRITING_TYPES } from "./b1";

describe("demo users", () => {
  it("finds the supervisor code case-insensitively, ignoring spaces", () =>
    expect(findDemoUser(" qd-supv ")).toMatchObject({ role: "supervisor" }));
  it("finds a student", () => expect(findDemoUser("QD-AZIZ")).toMatchObject({ role: "student", name: "Aziz" }));
  it("rejects an unknown code", () => expect(findDemoUser("nope")).toBeNull());
  it("has no real people: only the agreed demo names", () =>
    expect(DEMO_USERS.map(u => u.name).sort()).toEqual(["Aziz", "Javohir", "Malika", "Supervisor"]));
});

describe("levels and B1 content", () => {
  it("lists the 8 levels in order; A1 to C1 are built into the site", () => {
    expect(LEVELS.map(l => l.code)).toEqual(["A1", "A2", "B1", "B2", "C1", "C2", "Pre-IELTS", "IELTS"]);
    expect(LEVELS.filter(l => l.status !== "soon").map(l => l.code)).toEqual(["A1", "A2", "B1", "B2", "C1"]);
  });
  it("has 18 B1 units, all complete with 25 words, listening and Uzbek writing prompt", () => {
    expect(B1).toHaveLength(18);
    for (const u of B1) {
      expect(u.open).toBe(true);
      expect(u.words).toHaveLength(25);
      expect(u.listen?.questions.length).toBeGreaterThan(0);
      expect(u.writing?.promptUz.length).toBeGreaterThan(20);
      expect(u.listen?.mp3, `unit ${u.n} audio`).toMatch(/^https:\/\/downloads\.bbc\.co\.uk\/.+\.mp3$/);
      expect(u.listen?.mp3).not.toContain("/null");
    }
  });
  it("every writing type has its plan in Uzbek, phrase meanings and an example answer of 100+ words", () => {
    for (const [k, T] of Object.entries(WRITING_TYPES)) {
      expect(T.planUz, k).toHaveLength(T.plan.length);
      expect(T.phrasesUz, k).toHaveLength(T.phrases.length);
      expect(T.example.text.split(/\s+/).length, k).toBeGreaterThanOrEqual(100);
      expect(T.example.task.length, k).toBeGreaterThan(10);
      expect([...T.planUz, ...T.phrasesUz].filter(s => /[og]'/i.test(s)), k).toEqual([]);
    }
  });
  it("writing examples are on other topics than the units' tasks", () => {
    const tasks = B1.map(u => u.writing!.prompt);
    for (const T of Object.values(WRITING_TYPES)) expect(tasks).not.toContain(T.example.task);
  });
  it("every B1 example sentence has an Uzbek translation", () => {
    for (const u of B1) for (const w of u.words!) {
      expect(w.exUz, `unit ${u.n}: ${w.en}`).toBeTruthy();
      expect(w.exUz!).not.toMatch(/[og]'/i);
    }
  });
  it("every B1 listening question has an Uzbek translation", () => {
    for (const u of B1) for (const q of u.listen!.questions) {
      expect(q.qUz, `unit ${u.n}: ${q.q}`).toBeTruthy();
      expect(q.qUz!).not.toMatch(/[og]'/i);
    }
  });
  it("no plain apostrophe inside Uzbek oʻ/gʻ", () => {
    const uz = B1.flatMap(u => [...(u.words ?? []).map(w => w.uz), u.writing?.promptUz ?? "", ...(u.listen?.words ?? []).map(w => w.uz)]);
    expect(uz.filter(s => /[og]'/i.test(s))).toEqual([]);
  });
});
