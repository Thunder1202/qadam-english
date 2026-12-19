/* The level test: 4 parts of 8 (A1, A2, B1, B2), easy to hard. It only suggests a starting level; the Supervisor decides.
   Design: docs/superpowers/specs/2026-12-19-a1-a2-levels-design.md ("Placement test"). */
import { LEVEL_IDS, type LevelId } from "./level";

export const PART_PASS = 6; // of 8
export const PLACEMENT_KEY = "placement";

export interface PlacementResult { parts: number[]; suggest: LevelId; note?: string }
export type SavedPlacement = PlacementResult & { at: number };

/** right[i] = answers right in part i+1. The suggestion is the highest part passed in a row from A1; failing A1 means start at A1. */
export function placementResult(right: number[]): PlacementResult {
  let passed = 0;
  while (passed < right.length && right[passed] >= PART_PASS) passed++;
  const suggest = LEVEL_IDS[Math.max(passed - 1, 0)];
  return { parts: right, suggest, ...(passed === LEVEL_IDS.length ? { note: "You passed every part. C1 is not ready yet, so start at B2. · Hamma qismdan oʻtdingiz. C1 hali tayyor emas, B2 dan boshlang." } : {}) };
}
