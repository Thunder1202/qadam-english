import { describe, it, expect } from "vitest";
import { usesShortTest, shortLesson, uzOpenByDefault, B1_KNOWN_UNITS } from "./shortTest";
import { lessonFor } from "@/data/content";

describe("B1 short test for students who came up through A1/A2", () => {
  it("applies only to B1 grammar A1/A2 already taught, and only for students who started at A1 or A2", () => {
    expect(usesShortTest("b1", 1, "a2")).toBe(true);
    expect(usesShortTest("b1", 15, "a1")).toBe(true);
    expect(usesShortTest("b1", 12, "a2")).toBe(false); // articles: not taught in A1/A2
    expect(usesShortTest("b1", 1, "b1")).toBe(false);
    expect(usesShortTest("b2", 1, "a2")).toBe(false);
  });
  it("keeps the lesson's last exercises: at least 3 of them and at least 15 questions", () => {
    const full = lessonFor("b1", 1)!;
    const short = shortLesson(full);
    expect(short.exercises.length).toBeGreaterThanOrEqual(3);
    expect(short.exercises.length).toBeLessThan(full.exercises.length);
    expect(short.exercises.map(e => e.id)).toEqual(full.exercises.slice(-short.exercises.length).map(e => e.id));
    for (const u of B1_KNOWN_UNITS) expect(shortLesson(lessonFor("b1", u)!).exercises.flatMap(e => e.questions).length, `B1 unit ${u}`).toBeGreaterThanOrEqual(15);
  });
  it("opens the Uzbek explanations by default only at A1 and A2", () => {
    expect(uzOpenByDefault("a1")).toBe(true);
    expect(uzOpenByDefault("a2")).toBe(true);
    expect(uzOpenByDefault("b1")).toBe(false);
  });
});
