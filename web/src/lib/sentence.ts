/* The student's own sentence with a new word. The site checks the basics;
   the Supervisor decides if it is a good sentence. */
import { normalize } from "./check";

export const MIN_WORDS = 5;
const WILD = new Set(["someone", "something", "somebody", "sb", "sth", "somewhere"]);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function checkSentence(sentence: string, word: { base: string; forms: string[] }, examples: string[]): { ok: boolean; reasons: ("missingWord" | "tooShort" | "copied")[] } {
  const s = normalize(sentence);
  const reasons: ("missingWord" | "tooShort" | "copied")[] = [];
  if (s.split(" ").filter(Boolean).length < MIN_WORDS) reasons.push("tooShort");
  const found = [word.base, ...word.forms].some(f => {
    const parts = normalize(f).split(" ").filter(Boolean).map(p => (WILD.has(p) ? "(?:\\S+ ){0,2}\\S+" : esc(p)));
    return parts.length > 0 && new RegExp(`(^| )${parts.join(" ")}( |$)`).test(s);
  });
  if (!found) reasons.push("missingWord");
  if (examples.some(e => normalize(e) === s)) reasons.push("copied");
  return { ok: reasons.length === 0, reasons };
}

const CONS = /[^aeiou]y$/;
function verbForms(w: string, irregular: Record<string, string[]>): string[] {
  const third = CONS.test(w) ? w.slice(0, -1) + "ies" : /(s|sh|ch|x|z|o)$/.test(w) ? w + "es" : w + "s";
  const past = irregular[w] ?? [CONS.test(w) ? w.slice(0, -1) + "ied" : w.endsWith("e") ? w + "d" : w + "ed"];
  const ing = w.endsWith("ie") ? w.slice(0, -2) + "ying" : w.endsWith("e") && !w.endsWith("ee") ? w.slice(0, -1) + "ing" : w + "ing";
  const plural = third; // nouns: companion → companions
  return [w, third, ...past, ing, plural];
}

/** All forms of a word or phrase: the first word changes, the rest stays (rely on → relies on, relied on…). */
export function wordForms(phrase: string, irregular: Record<string, string[]> = {}): string[] {
  const [first, ...rest] = phrase.trim().split(/\s+/);
  const tail = rest.length ? " " + rest.join(" ") : "";
  return Array.from(new Set(verbForms(first.toLowerCase(), irregular).map(f => f + tail)));
}
