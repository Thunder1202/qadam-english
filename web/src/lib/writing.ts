import { IRREGULAR_PAST } from "@/data/verbs";
import { checkSentence, wordForms } from "./sentence";
import { wordCount } from "./typing";

export const MIN_UNIT_WORDS = 5;

/** Unit words used in the text, in any form (inherited, relied on, took over…). */
export function usedUnitWords(text: string, words: { en: string }[]): string[] {
  return words.filter(w => !checkSentence(text, { base: w.en, forms: wordForms(w.en, IRREGULAR_PAST) }, []).reasons.includes("missingWord")).map(w => w.en);
}

export function writingReady(text: string, words: { en: string }[], minWords: number, minUnitWords = MIN_UNIT_WORDS) {
  const n = wordCount(text), used = usedUnitWords(text, words);
  const need = { words: Math.max(0, minWords - n), unitWords: Math.max(0, minUnitWords - used.length) };
  return { ready: need.words === 0 && need.unitWords === 0, n, used, need };
}
