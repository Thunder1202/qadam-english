import type { TypingStats } from "./typing";

export type SentenceStatus = "pending" | "ok" | "redo";
export interface OwnSentence { word: string; text: string; status: SentenceStatus; stats: TypingStats; at: number; note?: string }
export interface WordsRecord {
  rounds: { score: number; at: number; missed: string[]; left?: boolean }[]; // left: started but not finished (reload or leave) – still counts as a try
  sentences: OwnSentence[];
}
export const emptyWords = (): WordsRecord => ({ rounds: [], sentences: [] });

export interface ListenRecord { seg: [number, number][]; duration: number; pct: number; plays: number; rounds: { score: number; total: number; at: number }[] }
export const emptyListen = (): ListenRecord => ({ seg: [], duration: 0, pct: 0, plays: 0, rounds: [] });

export interface WritingRecord {
  text: string; stats: TypingStats | null; submitted?: { at: number; words: number; flags: string[]; line: string };
  verdict?: "ok" | "redo"; note?: string;
}
export const emptyWriting = (): WritingRecord => ({ text: "", stats: null });
