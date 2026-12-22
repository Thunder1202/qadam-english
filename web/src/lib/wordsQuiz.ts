import type { Word } from "@/data/content-types";
import { isVerbWord, verbParts } from "./wordInfo";

export const WORDS_PASS = 9;
export const SENTENCES = 5;

export type WordQ = { word: Word; kind: "meaning"; options: string[] } | { word: Word; kind: "spell" } | { word: Word; kind: "past" };

/** Right answers for "write the past simple (V2)": burnt / burned out → both count. */
export function pastAnswers(w: Word): string[] {
  const v2 = verbParts(w.en)[1];
  const m = /^(\S+(?: \/ \S+)+)(.*)$/.exec(v2); // "burnt / burned out"
  return m ? m[1].split(" / ").map(x => x + m[2]) : [v2];
}

function rng(seed: number) {
  let h = seed * 2654435761 >>> 0;
  return () => { h = (h ^ (h << 13)) >>> 0; h = (h ^ (h >>> 17)) >>> 0; h = (h ^ (h << 5)) >>> 0; return h / 4294967296; };
}
function shuffle<T>(a: T[], r: () => number): T[] {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
}

/** 10 questions: "what does it mean?" (choose the Uzbek), "write the English word" (from the Uzbek),
    and 2 "write the past simple" for verbs, so V2 forms get practised too. */
export function buildWordQuiz(words: Word[], seed: number): WordQ[] {
  const r = rng(seed + 1);
  const verbs = shuffle(words.filter(isVerbWord), r);
  const past = verbs.length >= 2 ? verbs.slice(0, 2) : [];
  const pick = shuffle(words.filter(w => !past.includes(w)), r).slice(0, 10 - past.length);
  const qs: WordQ[] = pick.map((w, i) => {
    if (i % 2 === 0) {
      const wrong = shuffle(words.filter(x => x.uz !== w.uz), r).map(x => x.uz).filter((u, k, arr) => arr.indexOf(u) === k).slice(0, 3);
      return { word: w, kind: "meaning", options: shuffle([w.uz, ...wrong], r) };
    }
    return { word: w, kind: "spell" };
  });
  if (past.length) { qs.splice(4, 0, { word: past[0], kind: "past" }); qs.push({ word: past[1], kind: "past" }); }
  return qs;
}

/** Words for the student's own sentences: the ones missed in the quiz first, then others. */
export function sentenceWords(words: Word[], missed: string[], seed: number): Word[] {
  const first = words.filter(w => missed.includes(w.en));
  const rest = shuffle(words.filter(w => !missed.includes(w.en)), rng(seed + 99));
  return [...first, ...rest].slice(0, SENTENCES);
}

/** The unit's words can change after a student wrote sentences. Sentences already written always keep their place
    (instead of a word not written yet), so a finished words step never opens again because of a new word list. */
export function sentenceTasks(words: Word[], missed: string[], seed: number, written: { word: string; text: string }[]): Word[] {
  const base = sentenceWords(words, missed, seed);
  const old = written.filter(s => !base.some(w => w.en === s.word));
  if (!old.length) return base;
  const has = (w: Word) => written.some(s => s.word === w.en);
  const kept = old.map(s => words.find(w => w.en === s.word) ?? { en: s.word, uz: "", ex: "" });
  return [...base.filter(has), ...kept, ...base.filter(w => !has(w))].slice(0, SENTENCES);
}
