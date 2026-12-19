/* Which course level a page belongs to. Pages live under /a1/ … /b2/ and share the same code. */
export type LevelId = "a1" | "a2" | "b1" | "b2";
/** The course order. A student starts at a level the Supervisor picks; later levels open in this order. */
export const LEVEL_IDS: LevelId[] = ["a1", "a2", "b1", "b2"];
export const isLevelId = (s: unknown): s is LevelId => typeof s === "string" && (LEVEL_IDS as string[]).includes(s);
export const LEVEL_CODE: Record<LevelId, string> = { a1: "A1", a2: "A2", b1: "B1", b2: "B2" };
export const LEVEL_NAME: Record<LevelId, string> = { a1: "Beginner", a2: "Elementary", b1: "Intermediate", b2: "Upper-intermediate" };
/** The per-student saved value holding the starting level. Only a Supervisor may write it. */
export const START_KEY = "level-start";

/** Where a level's saved data lives. B1 keeps its original keys, so progress saved before B2 existed still works. */
export const lk = (lv: LevelId, key: string): string => (lv === "b1" ? key : `${lv}-${key}`);
