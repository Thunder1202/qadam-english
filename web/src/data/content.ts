/* Everything a page needs to know about a level's content, in one place. */
import type { LevelId } from "@/lib/level";
import type { Lesson } from "@/lib/types";
import type { B1Unit } from "./content-types";
import { nextTodo, OPEN_UNITS, type Lock, type Progress } from "@/lib/progress";
import { B1, B1_MIN_WORDS } from "./b1";
import { B2, B2_MIN_WORDS } from "./b2";
import { LESSONS } from "./lessons";
import { LESSONS_B2 } from "./lessons/b2";
import { B1_GRAMMAR, B2_GRAMMAR } from "./grammar-titles";

export const UNITS: Record<LevelId, B1Unit[]> = { b1: B1, b2: B2 };
export const LEVEL_LESSONS: Record<LevelId, Lesson[]> = { b1: LESSONS, b2: LESSONS_B2 };
export const GRAMMAR_TITLES: Record<LevelId, string[]> = { b1: B1_GRAMMAR, b2: B2_GRAMMAR };
export const MIN_WORDS: Record<LevelId, number> = { b1: B1_MIN_WORDS, b2: B2_MIN_WORDS };

export const lessonFor = (lv: LevelId, unit: number): Lesson | undefined => LEVEL_LESSONS[lv][unit - 1];

/** How many units of a level are open: the run from unit 1 whose grammar, words, listening and writing all exist. */
export function openUnits(lv: LevelId): number {
  let n = 0;
  for (const u of UNITS[lv]) { if (u.words && u.listen && u.writing && lessonFor(lv, u.n)) n++; else break; }
  return n;
}

/** B2 opens only when B1 is finished: every unit, review test and checkpoint. */
export function levelLock(lv: LevelId, b1: Progress): Lock {
  if (lv === "b2" && nextTodo(b1, OPEN_UNITS).kind !== "done") return { en: "Finish B1 first", uz: "Avval B1 ni tugating" };
  return null;
}

/** The level a student is working on now: B2 once all of B1 is finished, else B1. */
export const currentLevel = (b1: Progress): LevelId => (levelLock("b2", b1) ? "b1" : "b2");
