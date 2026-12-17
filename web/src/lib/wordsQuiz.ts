import type { Word } from "@/data/content-types";

export const WORDS_PASS = 9;
export const SENTENCES = 5;

export type WordQ = { word: Word; kind: "meaning"; options: string[] } | { word: Word; kind: "spell" };

function rng(seed: number) {
  let h = seed * 2654435761 >>> 0;
  return () => { h = (h ^ (h << 13)) >>> 0; h = (h ^ (h >>> 17)) >>> 0; h = (h ^ (h << 5)) >>> 0; return h / 4294967296; };
}
function shuffle<T>(a: T[], r: () => number): T[] {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
}

/** 10 questions: 5 "what does it mean?" (choose the Uzbek), 5 "write the English word" (from the Uzbek). */
export function buildWordQuiz(words: Word[], seed: number): WordQ[] {
  const r = rng(seed + 1);
  const pick = shuffle(words, r).slice(0, 10);
  return pick.map((w, i) => {
    if (i % 2 === 0) {
      const wrong = shuffle(words.filter(x => x.uz !== w.uz), r).map(x => x.uz).filter((u, k, arr) => arr.indexOf(u) === k).slice(0, 3);
      return { word: w, kind: "meaning", options: shuffle([w.uz, ...wrong], r) };
    }
    return { word: w, kind: "spell" };
  });
}

/** Words for the student's own sentences: the ones missed in the quiz first, then others. */
export function sentenceWords(words: Word[], missed: string[], seed: number): Word[] {
  const first = words.filter(w => missed.includes(w.en));
  const rest = shuffle(words.filter(w => !missed.includes(w.en)), rng(seed + 99));
  return [...first, ...rest].slice(0, SENTENCES);
}
