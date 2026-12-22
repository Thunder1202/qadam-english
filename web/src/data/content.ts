/* Everything a page needs to know about a level's content, in one place. */
import { LESSONS_A1 } from "./lessons/a1";
import { LESSONS_A2 } from "./lessons/a2";
import { LEVEL_IDS, LEVEL_CODE, isLevelId, type LevelId } from "@/lib/level";
import type { Lesson } from "@/lib/types";
import type { B1Unit, WritingType } from "./content-types";
import { nextTodo, OPEN_UNITS, type Lock, type Progress } from "@/lib/progress";
import { A1, A1_WRITING_TYPES } from "./a1";
import { A2, A2_WRITING_TYPES } from "./a2";
import { B1, B1_MIN_WORDS, WRITING_TYPES } from "./b1";
import { B2, B2_MIN_WORDS } from "./b2";
import { LESSONS } from "./lessons";
import { LESSONS_B2 } from "./lessons/b2";
import { LESSONS_C1 } from "./lessons/c1";
import { C1, C1_MIN_WORDS, C1_WRITING_TYPES } from "./c1";
import { A1_GRAMMAR, A2_GRAMMAR, B1_GRAMMAR, B2_GRAMMAR, C1_GRAMMAR } from "./grammar-titles";

export const UNITS: Record<LevelId, B1Unit[]> = { a1: A1, a2: A2, b1: B1, b2: B2, c1: C1 };
export const LEVEL_LESSONS: Record<LevelId, Lesson[]> = { a1: LESSONS_A1, a2: LESSONS_A2, b1: LESSONS, b2: LESSONS_B2, c1: LESSONS_C1 };
export const GRAMMAR_TITLES: Record<LevelId, string[]> = { a1: A1_GRAMMAR, a2: A2_GRAMMAR, b1: B1_GRAMMAR, b2: B2_GRAMMAR, c1: C1_GRAMMAR };
export const MIN_WORDS: Record<LevelId, number> = { a1: 15, a2: 40, b1: B1_MIN_WORDS, b2: B2_MIN_WORDS, c1: C1_MIN_WORDS };
/** At A1 and A2 the writing minimum grows unit by unit (A1 15 → 35, A2 40 → 70, B1 75 → 100), rounded to 5; B2 and C1 stay fixed. */
const GROWS: Partial<Record<LevelId, [number, number]>> = { a1: [15, 35], a2: [40, 70], b1: [75, 100] };
/** How many of the unit's words a writing task must use: fewer in the short A1/A2 texts. */
/** The writing type for a unit: the level's own types first, then B1's. */
const OWN_WRITING_TYPES: Partial<Record<LevelId, Record<string, WritingType>>> = { a1: A1_WRITING_TYPES, a2: A2_WRITING_TYPES, c1: C1_WRITING_TYPES };
export const writingType = (lv: LevelId, type: string): WritingType | undefined => OWN_WRITING_TYPES[lv]?.[type] ?? WRITING_TYPES[type];

export const unitWordsNeeded = (lv: LevelId): number => ({ a1: 3, a2: 4 } as Partial<Record<LevelId, number>>)[lv] ?? 5;
export function minWords(lv: LevelId, unit: number): number {
  const g = GROWS[lv];
  if (!g) return MIN_WORDS[lv];
  return Math.round((g[0] + ((g[1] - g[0]) * (unit - 1)) / 17) / 5) * 5;
}

export const lessonFor = (lv: LevelId, unit: number): Lesson | undefined => LEVEL_LESSONS[lv][unit - 1];

/** How many units of a level are open: the run from unit 1 whose grammar, words, listening and writing all exist. */
export function openUnits(lv: LevelId): number {
  let n = 0;
  for (const u of UNITS[lv]) { if (u.words && u.listen && u.writing && lessonFor(lv, u.n)) n++; else break; }
  return n;
}

/** Each level's progress, as saved for one student. */
export type AllProgress = Record<LevelId, Progress>;

/** The starting level the Supervisor picked; none (or a bad value) means B1, where everyone started before A1/A2 existed. */
export const startLevel = (v: unknown): LevelId => (isLevelId(v) ? v : "b1");

const at = (lv: LevelId) => LEVEL_IDS.indexOf(lv);
/** A level before the student's starting level: not required, but open for practice. */
export const isSkipped = (lv: LevelId, start: LevelId): boolean => at(lv) < at(start);

/** Every unit, review test and checkpoint of a fully written level is passed. */
export const levelDone = (lv: LevelId, p: Progress): boolean => openUnits(lv) === UNITS[lv].length && nextTodo(p, openUnits(lv)).kind === "done";

/** A level after the starting level opens only when the level before it is finished. */
export function levelLock(lv: LevelId, start: LevelId, all: AllProgress): Lock {
  if (at(lv) <= at(start)) return null;
  const prev = LEVEL_IDS[at(lv) - 1];
  if (openUnits(prev) === 0) return levelLock(prev, start, all); // a level with no units yet can't hold anyone back
  return levelDone(prev, all[prev]) ? null : { en: `Finish ${LEVEL_CODE[prev]} first`, uz: `Avval ${LEVEL_CODE[prev]} ni tugating` };
}

/** The level a student is working on: the first level from their starting level on that has units and isn't finished.
    A level with no units yet is passed over, so a starting level picked too early can't trap anyone. */
export function currentLevel(start: LevelId, all: AllProgress): LevelId {
  const ahead = LEVEL_IDS.slice(at(start)).filter(lv => openUnits(lv) > 0);
  return ahead.find(lv => !levelDone(lv, all[lv])) ?? ahead[ahead.length - 1] ?? "b1";
}

export type LevelState = "soon" | "skipped" | "current" | "done" | "locked";
/** How a level shows in the menu and on the home page, for one student. */
export function levelState(lv: LevelId, start: LevelId, all: AllProgress): LevelState {
  if (openUnits(lv) === 0) return "soon";
  if (lv === currentLevel(start, all)) return "current";
  if (isSkipped(lv, start)) return "skipped";
  if (levelDone(lv, all[lv])) return "done";
  return levelLock(lv, start, all) ? "locked" : "current";
}
