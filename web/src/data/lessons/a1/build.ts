/* Small builders for A1/A2 lessons: the same Lesson shape as B1, written shorter.
   A1 lessons are short on theory and long on practice; every line has its Uzbek. */
import type { Block, Exercise, FormRow, Pair, Question, Section } from "@/lib/types";

export const p = (en: string, uz: string): Block => ({ t: "p", en, uz });
export const ex = (en: string, uz: string, why: Pair): Block => ({ t: "example", en, uz, why });
export const tip = (en: string, uz: string): Block => ({ t: "note", tone: "tip", en, uz });
export const warn = (en: string, uz: string): Block => ({ t: "note", tone: "warn", en, uz });
export const rule = (en: string, uz: string): Block => ({ t: "note", tone: "rule", en, uz });
export const words = (...items: [string, string][]): Block => ({ t: "words", items });
export const table = (caption: Pair, head: string[], rows: string[][]): Block => ({ t: "table", caption, head, rows });
export const formula = (title: Pair, rows: FormRow[]): Block => ({ t: "formula", title, rows });
export const mistake = (wrong: string, right: string, why: Pair): Block => ({ t: "mistake", wrong, right, why });
export const diff = (en: string[], uz: string[]): Block => ({ t: "diff", en, uz });
export const steps = (title: Pair, en: string[], uz: string[]): Block => ({ t: "steps", title, en, uz });

const TITLES: Record<Section["id"], Pair> = {
  what: ["1. What is it?", "1. Bu nima?"],
  built: ["2. How is it built?", "2. Qanday tuziladi?"],
  forms: ["3. Negative and questions", "3. Inkor va soʻroq"],
  more: ["4. A bit more", "4. Yana biroz"],
  exceptions: ["5. Watch out", "5. Ehtiyot boʻling"],
  use: ["6. When do we use it?", "6. Qachon ishlatamiz?"],
  signals: ["7. Words that help", "7. Yordamchi soʻzlar"],
  uzbek: ["8. English and Uzbek", "8. Ingliz va oʻzbek tili"],
  mistakes: ["9. Common mistakes", "9. Koʻp uchraydigan xatolar"],
  summary: ["10. Summary", "10. Xulosa"],
};
export const sec = (id: Section["id"], ...blocks: Block[]): Section => ({ id, title: TITLES[id], blocks });

type H = Pair;
/** Fill the blank. */
export const t = (id: string, prompt: string, accepted: string[], hint: H, why: H, tr: string): Question => ({ id, kind: "type", prompt, accepted, hint, why, tr });
/** Pick one; the right answer is first in `options` here and is shuffled on screen. */
export const c = (id: string, prompt: string, options: string[], hint: H, why: H, tr: string): Question => ({ id, kind: "choose", prompt, options, accepted: [options[0]], hint, why, tr });
export const rw = (id: string, prompt: string, right: boolean, hint: H, why: H, tr: string): Question => ({ id, kind: "rightwrong", prompt, accepted: [right ? "right" : "wrong"], hint, why, tr });
export const m = (id: string, prompt: string, badIndex: number, accepted: string[], hint: H, why: H, tr: string): Question => ({ id, kind: "mistake", prompt, badIndex, accepted, hint, why, tr });
export const o = (id: string, words: string[], accepted: string[], hint: H, why: H, tr: string): Question => ({ id, kind: "order", prompt: "Make a sentence.", words, accepted, hint, why, tr });
export const f = (id: string, prompt: string, accepted: string[], hint: H, why: H, tr: string): Question => ({ id, kind: "full", prompt, accepted, hint, why, tr });
export const tl = (id: string, uz: string, accepted: string[], hint: H, why: H, en: string): Question => ({ id, kind: "translate", prompt: uz, accepted, hint, why, tr: en });

export const exercise = (id: string, n: number, title: Pair, instr: Pair, questions: Question[]): Exercise =>
  ({ id, title: [`Exercise ${n} · ${title[0]}`, `${n}-mashq · ${title[1]}`], instr, questions });
