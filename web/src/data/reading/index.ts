import type { LevelId } from "@/lib/level";
import type { Reading } from "./build";
export type { Reading, ReadingQ } from "./build";

/** Loaded only on the Reading page and only for one level: the texts are too big to send with every page. */
export const loadReadings: Record<LevelId, () => Promise<Reading[]>> = {
  a1: () => import("./a1").then(m => m.A1_READING),
  a2: () => import("./a2").then(m => m.A2_READING),
  b1: () => import("./b1").then(m => m.B1_READING),
  b2: () => import("./b2").then(m => m.B2_READING),
  c1: () => import("./c1").then(m => m.C1_READING),
};
