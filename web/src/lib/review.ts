/* Review tests (after every 3 units) and checkpoints (after every 6), for any level: mixed questions from
   the units' words, grammar banks and irregular verbs, for the two-tries engine. */
import { UNITS, LEVEL_LESSONS } from "@/data/content";
import { checkpointUnits } from "./progress";
import type { LevelId } from "./level";
import { VERBS } from "@/data/verbs";
import type { Word } from "@/data/content-types";
import type { Attempt, Exercise, Question } from "./types";
import { verbDrill, pickDrillVerbs } from "./verbs";

export const REVIEW_PASS = 90;
export const WEAK_BELOW = 80;

function rng(seed: number) {
  let h = (seed * 2654435761) >>> 0 || 1;
  return () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; };
}
function shuffle<T>(a: T[], r: () => number): T[] {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
}

function wordQuestion(w: Word, unit: number, i: number, pool: Word[], r: () => number): Question {
  const topic = `Words · Unit ${unit}`;
  const why: [string, string] = [`**${w.en}** = ${w.uz}. Example: *${w.ex}*`, `**${w.en}** – ${w.uz}. Misol: *${w.ex}*`];
  const blanked = w.ex.replace(new RegExp(w.en.split(" ")[0].slice(0, Math.max(3, w.en.split(" ")[0].length - 2)) + "\\w*", "i"), "___");
  if (i % 2 === 0) {
    const wrong = shuffle(pool.filter(x => x.uz !== w.uz), r).map(x => x.uz).filter((u, k, a) => a.indexOf(u) === k).slice(0, 3);
    return { id: `rw-${unit}-${w.en}`, kind: "choose", prompt: `What does **${w.en}** mean?`, options: shuffle([w.uz, ...wrong], r), accepted: [w.uz],
      hint: [`Think of the example: *${blanked}*`, `Misolni eslang: *${blanked}*`], why, tr: w.uz, topic };
  }
  return { id: `rw-${unit}-${w.en}`, kind: "translate", prompt: w.uz, accepted: [w.en],
    hint: [`It is in this sentence: *${blanked}*`, `Bu soʻz shu gapda bor: *${blanked}*`], why, tr: w.en, topic };
}

function wordQs(units: number[], count: number, r: () => number, lv: LevelId = "b1"): Question[] {
  const pool = units.flatMap(u => (UNITS[lv][u - 1].words ?? []).map(w => ({ w, u })));
  const all = pool.map(p => p.w);
  return shuffle(pool, r).slice(0, count).map((p, i) => wordQuestion(p.w, p.u, i, all, r));
}

/** Grammar questions from the lessons of these units only. Weak ones (not right on the first try in practice) first. */
function grammarQs(lv: LevelId, units: number[], count: number, r: () => number, prefer: string[] = [], exclude = new Set<string>(), kinds?: Question["kind"][]): Question[] {
  const bank = units.flatMap(u => LEVEL_LESSONS[lv][u - 1]?.exercises.flatMap(e => e.questions) ?? [])
    .filter(q => !exclude.has(q.id) && (!kinds || kinds.includes(q.kind)));
  const mixed = shuffle(bank, r);
  const weak = mixed.filter(q => prefer.includes(q.id)), rest = mixed.filter(q => !prefer.includes(q.id));
  // spread across topics: take round-robin by lesson so one topic doesn't fill the test
  const byTopic = new Map<string, Question[]>();
  for (const q of rest) byTopic.set(q.topic ?? "", [...(byTopic.get(q.topic ?? "") ?? []), q]);
  const spread: Question[] = [];
  while (spread.length < rest.length) for (const list of byTopic.values()) { const q = list.shift(); if (q) spread.push(q); }
  // a twin outside this test would not exist here, so a shown question comes back as itself
  return [...weak, ...spread].slice(0, count).map(q => ({ ...q, twinId: undefined }));
}

const ex = (id: string, title: [string, string], instr: [string, string], questions: Question[]): Exercise => ({ id, title, instr, questions });

export function buildReview(units: number[], opts: { words: number; grammar: number; verbs: number }, seed: number, prefer: string[] = [], lv: LevelId = "b1"): Exercise[] {
  const r = rng(seed * 7 + units[0]);
  const out: Exercise[] = [];
  if (opts.words) out.push(ex(`rv${units[0]}-words`, ["Words", "Soʻzlar"], ["Words from these units.", "Shu unitlardagi soʻzlar."], wordQs(units, opts.words, r, lv)));
  if (opts.grammar) out.push(ex(`rv${units[0]}-grammar`, ["Grammar", "Grammatika"], ["Grammar from these units.", "Shu unitlardagi grammatika."], grammarQs(lv, units, opts.grammar, r, prefer)));
  if (opts.verbs) out.push(ex(`rv${units[0]}-verbs`, ["Irregular verbs", "Notoʻgʻri feʼllar"], ["Write the V2 (past simple).", "V2 shaklini yozing."], verbDrill(pickDrillVerbs(VERBS, [], opts.verbs, seed), "v2")));
  return out;
}

export function buildCheckpoint(seed: number, prefer: string[] = [], n = 1, lv: LevelId = "b1"): Exercise[] {
  const units = checkpointUnits(n), id = n === 1 ? "cp" : `cp${n}`, span = `${units[0]}–${units[5]}`;
  const r = rng(seed * 13 + 101);
  const mistakes = units.map(u => shuffle((LEVEL_LESSONS[lv][u - 1]?.exercises ?? []).flatMap(e => e.questions).filter(q => q.kind === "mistake"), r)[0]).filter(Boolean).map(q => ({ ...q, twinId: undefined }));
  const used = new Set(mistakes.map(q => q.id));
  return [
    ex(`${id}-words`, ["Words", "Soʻzlar"], [`Words from units ${span}.`, `${span}-unitlardagi soʻzlar.`], wordQs(units, 12, r, lv)),
    ex(`${id}-grammar`, ["Grammar", "Grammatika"], ["Grammar from all six lessons.", "Oltita darsning grammatikasi."], grammarQs(lv, units, 18, r, prefer, used)),
    ex(`${id}-verbs`, ["Irregular verbs", "Notoʻgʻri feʼllar"], ["Write V2 and V3, with a space between.", "V2 va V3 ni yozing."], verbDrill(pickDrillVerbs(VERBS, [], 10, seed + 3), "both")),
    ex(`${id}-mistakes`, ["Find the mistake", "Xatoni toping"], ["One word in each sentence is wrong. Tap it and correct it.", "Har bir gapda bitta soʻz xato. Uni bosing va tuzating."], mistakes),
  ];
}

export type TopicScore = { topic: string; right: number; total: number; pct: number };

/** First-try results per topic, in the order the topics first appear. */
export function topicScores(attempts: Attempt[], questions: { id: string; topic?: string }[]): TopicScore[] {
  const topicOf = new Map(questions.map(q => [q.id, q.topic ?? "Other"]));
  const m = new Map<string, TopicScore>();
  for (const q of questions) if (!m.has(q.topic ?? "Other")) m.set(q.topic ?? "Other", { topic: q.topic ?? "Other", right: 0, total: 0, pct: 0 });
  for (const a of attempts) {
    if (a.practiceOnly || a.result === "pending") continue;
    const t = m.get(topicOf.get(a.qid) ?? "Other");
    if (!t) continue;
    t.total++; if (a.result === "first") t.right++;
  }
  return [...m.values()].filter(t => t.total > 0).map(t => ({ ...t, pct: Math.round((t.right / t.total) * 100) }));
}

export const weakTopics = (attempts: Attempt[], questions: { id: string; topic?: string }[]) =>
  topicScores(attempts, questions).filter(t => t.pct < WEAK_BELOW).sort((a, b) => a.pct - b.pct);

/** "Practise my weak topics": grammar questions from the weak lessons, word questions from weak units. */
export function weakRound(weak: string[], seed: number, lv: LevelId = "b1"): Exercise[] {
  const r = rng(seed * 31 + 7);
  const lessons = LEVEL_LESSONS[lv].map((l, i) => ({ l, u: i + 1 })).filter(x => weak.includes(x.l.title[0]));
  const wordUnits = weak.map(t => /^Words · Unit (\d+)$/.exec(t)?.[1]).filter(Boolean).map(Number);
  const qs = [...(lessons.length ? grammarQs(lv, lessons.map(x => x.u), 10, r) : []), ...(wordUnits.length ? wordQs(wordUnits, 6, r, lv) : []),
    ...(weak.includes("Irregular verbs") ? verbDrill(pickDrillVerbs(VERBS, [], 6, seed), "both") : [])];
  return [ex(`weak-${seed}`, ["My weak topics", "Zaif mavzularim"], ["Practice only: this round doesnʼt change your result.", "Faqat mashq: natijangiz oʻzgarmaydi."], qs)];
}
