/* Practice engine (pure). Two tries before the answer:
   1st wrong → "tryAgain" (hint only)  · right on 2nd → "second"  · 2nd wrong → "shown" (answer + why).
   A shown question comes back ~2 questions later as PRACTICE ONLY (its twin if one is written):
   practice-only answers never change the score, so retyping a shown answer gains nothing.
   The first (scored) attempt per question is kept forever: reloads and restarts never reset it. */
import type { Attempt, Exercise, Question } from "./types";
import { isRight } from "./check";

type Item = { qid: string; practiceOnly: boolean };

export interface Session {
  exercises: Exercise[];
  ex: number;
  queues: Item[][];
  scored: Record<string, Attempt>; // the one attempt per question that counts
  log: Attempt[];                  // practice-only attempts
  live: Attempt | null;            // practice-only attempt in progress
}

export type Outcome = "right" | "tryAgain" | "shown";
const RETURN_AFTER = 2;

function find(s: Session, qid: string): Question {
  for (const e of s.exercises) for (const q of e.questions) if (q.id === qid) return q;
  throw new Error(`Unknown question ${qid}`);
}

export function startSession(exercises: Exercise[], saved: Attempt[] = []): Session {
  const scored: Record<string, Attempt> = {};
  const log: Attempt[] = [];
  const known = new Set(exercises.flatMap(e => e.questions.map(q => q.id)));
  for (const a of saved) {
    if (!known.has(a.qid)) continue; // the lesson changed: old answers for removed questions are dropped
    if (a.practiceOnly) log.push(a);
    else scored[a.qid] = a;
  }
  const queues = exercises.map(e =>
    e.questions.filter(q => !scored[q.id] || scored[q.id].result === "pending").map(q => ({ qid: q.id, practiceOnly: false })));
  const firstOpen = queues.findIndex(qs => qs.length > 0);
  return { exercises, ex: firstOpen < 0 ? 0 : firstOpen, queues, scored, log, live: null };
}

export function current(s: Session): { q: Question; ex: number; practiceOnly: boolean; tryNo: 1 | 2 } | null {
  const item = s.queues[s.ex]?.[0];
  if (!item) return null;
  const pending = item.practiceOnly
    ? s.live?.qid === item.qid && s.live.tries.length === 1
    : s.scored[item.qid]?.result === "pending";
  return { q: find(s, item.qid), ex: s.ex, practiceOnly: item.practiceOnly, tryNo: pending ? 2 : 1 };
}

export function answer(s: Session, given: string): { s: Session; outcome: Outcome } {
  const item = s.queues[s.ex]?.[0];
  if (!item) return { s, outcome: "right" };
  const q = find(s, item.qid);
  const prior = item.practiceOnly
    ? (s.live?.qid === item.qid ? s.live.tries : [])
    : (s.scored[item.qid]?.result === "pending" ? s.scored[item.qid].tries : []);
  const tries = [...prior, given];
  const ok = isRight(given, q.accepted, q);
  const outcome: Outcome = ok ? "right" : tries.length === 1 ? "tryAgain" : "shown";
  const result: Attempt["result"] = ok ? (tries.length === 1 ? "first" : "second") : tries.length === 1 ? "pending" : "shown";
  const attempt: Attempt = { qid: item.qid, tries, result, practiceOnly: item.practiceOnly, at: Date.now() };

  const next: Session = { ...s, queues: s.queues.map(x => x.slice()), scored: { ...s.scored }, log: s.log.slice(), live: s.live };
  if (outcome === "tryAgain") {
    if (item.practiceOnly) next.live = attempt; else next.scored[item.qid] = attempt;
    return { s: next, outcome };
  }
  if (item.practiceOnly) { next.log.push(attempt); next.live = null; } else next.scored[item.qid] = attempt;
  const queue = next.queues[s.ex];
  queue.shift();
  if (outcome === "shown") queue.splice(Math.min(RETURN_AFTER, queue.length), 0, { qid: q.twinId ?? q.id, practiceOnly: true });
  return { s: next, outcome };
}

/** Score that counts: questions right on the FIRST try, out of all questions decided so far. */
export function firstTryScore(s: Session): { right: number; total: number; pct: number } {
  const done = Object.values(s.scored).filter(a => a.result !== "pending");
  const right = done.filter(a => a.result === "first").length;
  return { right, total: done.length, pct: done.length ? Math.round((right / done.length) * 100) : 0 };
}

export function attempts(s: Session): Attempt[] {
  return [...Object.values(s.scored), ...s.log];
}

export function goTo(s: Session, ex: number): Session {
  return { ...s, ex, live: null };
}

/** Start all over: every question is asked again, but already-scored ones only as practice. */
export function restart(s: Session): Session {
  const queues = s.exercises.map(e => e.questions.map(q => {
    const a = s.scored[q.id];
    return { qid: q.id, practiceOnly: !!a && a.result !== "pending" };
  }));
  return { ...s, ex: 0, queues, live: null };
}

/** "Practise the hard ones again": only these questions, all practice-only, so the score never changes. */
export function practiseOnly(s: Session, qids: string[]): Session {
  const set = new Set(qids);
  const queues = s.exercises.map(e => e.questions.filter(q => set.has(q.id)).map(q => ({ qid: q.id, practiceOnly: true })));
  const firstOpen = queues.findIndex(qs => qs.length > 0);
  return { ...s, queues, ex: firstOpen < 0 ? 0 : firstOpen, live: null };
}

export const PASS_RATIO = 0.9;
/** Pass decisions use the real ratio: 43/48 is 89.6% and does not pass, even though it shows as "90%". */
export const passesMark = (right: number, total: number) => total > 0 && right / total >= PASS_RATIO - 1e-9;
