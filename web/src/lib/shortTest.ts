/* Design fix 1 and 2 (docs/superpowers/specs/2026-12-19-a1-a2-levels-design.md):
   B1 re-teaches 13 grammar points A1/A2 already taught, so students who came up through A1/A2 pass them with a short test;
   and beginners can't read the English explanations, so A1/A2 lesson pages open the Uzbek by default. */
import type { LevelId } from "./level";
import type { Lesson } from "./types";

/** B1 units whose grammar A1/A2 already taught: to be … future forms, comparatives, modal verbs, quantifiers, first conditional. */
export const B1_KNOWN_UNITS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15];

export const usesShortTest = (lv: LevelId, unit: number, start: LevelId): boolean =>
  lv === "b1" && (start === "a1" || start === "a2") && B1_KNOWN_UNITS.includes(unit);

/** The lesson with only its last exercises (the harder, mixed ones): at least 3 exercises and at least 15 questions. */
export function shortLesson(l: Lesson): Lesson {
  let k = Math.min(3, l.exercises.length);
  const count = () => l.exercises.slice(-k).reduce((n, e) => n + e.questions.length, 0);
  while (k < l.exercises.length && count() < 15) k++;
  return { ...l, exercises: l.exercises.slice(-k) };
}

export const uzOpenByDefault = (lv: LevelId): boolean => lv === "a1" || lv === "a2";
