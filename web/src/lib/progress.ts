/* Progress and the strict order: a unit opens only when every step of the unit before is passed;
   review tests come after units 3 and 6 and lock the next unit the same way; the 1–6 checkpoint
   opens after review test 2. A pass is never undone by a later, worse retry. */

export type StepId = "grammar" | "words" | "listen" | "writing";
export const STEPS: StepId[] = ["grammar", "words", "listen", "writing"]; // Grammar first: the other steps use it
export const STEP_NAME: Record<StepId, string> = { grammar: "Grammar", words: "Words", listen: "Listening", writing: "Writing" };
export const STEP_NAME_UZ: Record<StepId, string> = { grammar: "Grammatika", words: "Soʻzlar", listen: "Tinglash", writing: "Yozish" };

export const OPEN_UNITS = 6;
export const REVIEW_AFTER = [3, 6]; // review test n comes after unit REVIEW_AFTER[n-1]

export interface StepResult {
  passed: boolean;
  score: number;
  total: number;
  tries: number;      // how many times this step was attempted
  at: number;
  minutes?: number;
  sittings?: number;
  detail?: unknown;   // step-specific record for the Supervisor (attempts, typing stats, …)
}

export interface Progress {
  units: Record<number, Partial<Record<StepId, StepResult>>>;
  reviews: Record<number, StepResult>;
  checkpoint?: StepResult;
}

export type Lock = { en: string; uz: string } | null;

export const emptyProgress = (): Progress => ({ units: {}, reviews: {} });

const passed = (r?: StepResult) => !!r?.passed;

/** Record a step result. Keeps an earlier pass if the new attempt failed. */
export function withStep(p: Progress, unit: number, step: StepId, r: StepResult): Progress {
  const old = p.units[unit]?.[step];
  const keep = passed(old) && !r.passed ? { ...old!, tries: r.tries } : r;
  return { ...p, units: { ...p.units, [unit]: { ...p.units[unit], [step]: keep } } };
}

export function withReview(p: Progress, n: number, r: StepResult): Progress {
  const old = p.reviews[n];
  return { ...p, reviews: { ...p.reviews, [n]: passed(old) && !r.passed ? { ...old, tries: r.tries } : r } };
}

export function withCheckpoint(p: Progress, r: StepResult): Progress {
  return { ...p, checkpoint: passed(p.checkpoint) && !r.passed ? { ...p.checkpoint!, tries: r.tries } : r };
}

export function unitDone(p: Progress, n: number): boolean {
  return STEPS.every(s => passed(p.units[n]?.[s]));
}

export function unitLock(p: Progress, n: number): Lock {
  if (n > OPEN_UNITS) return { en: "Coming soon", uz: "Tez orada" };
  if (n === 1) return null;
  const prev = n - 1;
  const missing = STEPS.find(s => !passed(p.units[prev]?.[s]));
  if (missing) return { en: `Finish ${STEP_NAME[missing]} in Unit ${prev} first`, uz: `Avval ${prev}-unitdagi ${STEP_NAME[missing]} ni tugating` };
  const r = REVIEW_AFTER.indexOf(prev);
  if (r >= 0 && !passed(p.reviews[r + 1])) return { en: `Pass Review test ${r + 1} first`, uz: `Avval ${r + 1}-takrorlash testidan oʻting` };
  return null;
}

export function reviewLock(p: Progress, n: number): Lock {
  const last = REVIEW_AFTER[n - 1];
  for (let u = last - 2; u <= last; u++)
    if (!unitDone(p, u)) return { en: `Finish Unit ${u} first`, uz: `Avval ${u}-unitni tugating` };
  return null;
}

export function checkpointLock(p: Progress): Lock {
  return passed(p.reviews[2]) ? null : { en: "Pass Review test 2 first", uz: "Avval 2-takrorlash testidan oʻting" };
}

export type Todo = { kind: "step"; unit: number; step: StepId } | { kind: "review"; n: number } | { kind: "checkpoint" } | { kind: "done" };

/** The next thing to do, in the strict order. */
export function nextTodo(p: Progress): Todo {
  for (let u = 1; u <= OPEN_UNITS; u++) {
    const s = STEPS.find(st => !passed(p.units[u]?.[st]));
    if (s) return { kind: "step", unit: u, step: s };
    const r = REVIEW_AFTER.indexOf(u);
    if (r >= 0 && !passed(p.reviews[r + 1])) return { kind: "review", n: r + 1 };
  }
  return passed(p.checkpoint) ? { kind: "done" } : { kind: "checkpoint" };
}
