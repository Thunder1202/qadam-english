/* Progress and the strict order: a unit opens only when every step of the unit before is passed;
   review tests come after every 3 units (3, 6 … 18) and lock the next unit the same way; a checkpoint
   comes after every 6 units (1–6, 7–12, 13–18), after that block's last review test, and
   locks the next unit too. A pass is never undone by a later, worse retry. */

export type StepId = "grammar" | "words" | "listen" | "writing";
export const STEPS: StepId[] = ["grammar", "words", "listen", "writing"]; // Grammar first: the other steps use it
export const STEP_NAME: Record<StepId, string> = { grammar: "Grammar", words: "Words", listen: "Listening", writing: "Writing" };
export const STEP_NAME_UZ: Record<StepId, string> = { grammar: "Grammatika", words: "Soʻzlar", listen: "Tinglash", writing: "Yozish" };

export const OPEN_UNITS = 18; // B1; a level's open units come from src/data/content.ts openUnits()
export const REVIEW_AFTER = [3, 6, 9, 12, 15, 18]; // review test n comes after unit REVIEW_AFTER[n-1]
export const CHECKPOINT_AFTER = [6, 12, 18]; // checkpoint n comes after unit CHECKPOINT_AFTER[n-1] (and its review test)
/** The units a checkpoint covers: 1 → 1–6, 2 → 7–12, 3 → 13–18. */
export const checkpointUnits = (n: number) => Array.from({ length: 6 }, (_, i) => (n - 1) * 6 + i + 1);
export const checkpointName = (n: number) => { const u = checkpointUnits(n); return `Units ${u[0]}–${u[5]} checkpoint`; };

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
  checkpoint?: StepResult;   // checkpoint 1 (units 1–6); kept under this name for progress saved before checkpoint 2
  checkpoint2?: StepResult;  // checkpoint 2 (units 7–12)
  checkpoint3?: StepResult;  // checkpoint 3 (units 13–18)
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

type CheckpointKey = "checkpoint" | "checkpoint2" | "checkpoint3";
const checkpointKey = (n: number): CheckpointKey | undefined => (n === 1 ? "checkpoint" : n === 2 ? "checkpoint2" : n === 3 ? "checkpoint3" : undefined);
export const checkpointResult = (p: Progress, n: number): StepResult | undefined => { const k = checkpointKey(n); return k ? p[k] : undefined; };

export function withCheckpoint(p: Progress, r: StepResult, n = 1): Progress {
  const old = checkpointResult(p, n);
  const k = checkpointKey(n);
  if (!k) return p;
  return { ...p, [k]: passed(old) && !r.passed ? { ...old!, tries: r.tries } : r };
}

export function unitDone(p: Progress, n: number): boolean {
  return STEPS.every(s => passed(p.units[n]?.[s]));
}

export function unitLock(p: Progress, n: number, open = OPEN_UNITS): Lock {
  if (n > open) return { en: "Coming soon", uz: "Tez orada" };
  if (n === 1) return null;
  const prev = n - 1;
  const missing = STEPS.find(s => !passed(p.units[prev]?.[s]));
  if (missing) return { en: `Finish ${STEP_NAME[missing]} in Unit ${prev} first`, uz: `Avval ${prev}-unitdagi ${STEP_NAME[missing]} ni tugating` };
  const r = REVIEW_AFTER.indexOf(prev);
  if (r >= 0 && !passed(p.reviews[r + 1])) return { en: `Pass Review test ${r + 1} first`, uz: `Avval ${r + 1}-takrorlash testidan oʻting` };
  const c = CHECKPOINT_AFTER.indexOf(prev);
  if (c >= 0 && !passed(checkpointResult(p, c + 1))) {
    const u = checkpointUnits(c + 1);
    return { en: `Pass the ${checkpointName(c + 1)} first`, uz: `Avval ${u[0]}–${u[5]}-unitlar yakuniy tekshiruvidan oʻting` };
  }
  return null;
}

export function reviewLock(p: Progress, n: number): Lock {
  const last = REVIEW_AFTER[n - 1];
  for (let u = last - 2; u <= last; u++)
    if (!unitDone(p, u)) return { en: `Finish Unit ${u} first`, uz: `Avval ${u}-unitni tugating` };
  return null;
}

export function checkpointLock(p: Progress, n = 1): Lock {
  const review = REVIEW_AFTER.indexOf(CHECKPOINT_AFTER[n - 1]) + 1;
  return passed(p.reviews[review]) ? null : { en: `Pass Review test ${review} first`, uz: `Avval ${review}-takrorlash testidan oʻting` };
}

export type Todo = { kind: "step"; unit: number; step: StepId } | { kind: "review"; n: number } | { kind: "checkpoint"; n: number } | { kind: "done" };

/** The next thing to do, in the strict order. */
export function nextTodo(p: Progress, open = OPEN_UNITS): Todo {
  for (let u = 1; u <= open; u++) {
    const s = STEPS.find(st => !passed(p.units[u]?.[st]));
    if (s) return { kind: "step", unit: u, step: s };
    const r = REVIEW_AFTER.indexOf(u);
    if (r >= 0 && !passed(p.reviews[r + 1])) return { kind: "review", n: r + 1 };
    const c = CHECKPOINT_AFTER.indexOf(u);
    if (c >= 0 && !passed(checkpointResult(p, c + 1))) return { kind: "checkpoint", n: c + 1 };
  }
  return { kind: "done" };
}
