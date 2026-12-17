/* Which course level a page belongs to. Pages live under /b1/… and /b2/… and share the same code. */
export type LevelId = "b1" | "b2";
export const LEVEL_IDS: LevelId[] = ["b1", "b2"];
export const isLevelId = (s: unknown): s is LevelId => s === "b1" || s === "b2";
export const LEVEL_CODE: Record<LevelId, string> = { b1: "B1", b2: "B2" };
export const LEVEL_NAME: Record<LevelId, string> = { b1: "Intermediate", b2: "Upper-intermediate" };

/** Where a level's saved data lives. B1 keeps its original keys, so progress saved before B2 existed still works. */
export const lk = (lv: LevelId, key: string): string => (lv === "b1" ? key : `${lv}-${key}`);
