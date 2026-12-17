/* The student's own sentence with a new word. The site checks the basics;
   the Supervisor decides if it is a good sentence. */
import { normalize } from "./check";

export const MIN_WORDS = 5;
const WILD = new Set(["someone", "something", "somebody", "sb", "sth", "somewhere"]);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const DET = new Set(["a", "an", "the", "my", "your", "his", "her", "their", "our", "ones", "someones"]);

/** True when the normalized sentence contains the phrase: "someone" stands for 1–3 words, a/the/my… for 0–2 words. */
function hasPhrase(s: string, phrase: string): boolean {
  // "someone's" / "one's" are placeholders for my, their, Ali's…: keep them as one word (normalize would read 's as "is")
  // "…" in a phrase (so … that, both … and) stands for 1–4 words
  const toks = normalize(phrase.replace(/\b(someone|somebody|one)['’ʼ]s\b/gi, "$1s").replace(/…|\.\.\./g, " xgap ")).split(" ").filter(Boolean);
  if (!toks.length) return false;
  if (toks.length === 2 && PARTICLES.has(toks[1]) && new RegExp(" " + esc(toks[0]) + " (?:\\S+ ){1,4}" + esc(toks[1]) + " ").test(" " + s + " ")) return true; // made the story up
  const plain = (p: string) => !WILD.has(p) && !DET.has(p) && p !== "xgap";
  if (toks.length === 2 && toks.every(plain) && new RegExp(" " + esc(toks[0]) + " (?:\\S+ ){0,3}" + esc(toks[1]) + " ").test(" " + s + " ")) return true; // made a lot of progress
  const body = toks.map(p => (p === "xgap" ? "(?:\\S+ ){1,4}" : WILD.has(p) ? "(?:\\S+ ){1,3}" : DET.has(p) ? "(?:\\S+ ){0,2}" : esc(p) + " ")).join("");
  return new RegExp(" " + body).test(" " + s + " ");
}

export function checkSentence(sentence: string, word: { base: string; forms: string[] }, examples: string[]): { ok: boolean; reasons: ("missingWord" | "tooShort" | "copied")[] } {
  const s = normalize(sentence);
  const reasons: ("missingWord" | "tooShort" | "copied")[] = [];
  if (s.split(" ").filter(Boolean).length < MIN_WORDS) reasons.push("tooShort");
  if (![word.base, ...word.forms].some(f => hasPhrase(s, f))) reasons.push("missingWord");
  if (examples.some(e => normalize(e) === s)) reasons.push("copied");
  return { ok: reasons.length === 0, reasons };
}

const CONS = /[^aeiou]y$/;
const PARTICLES = new Set(["off", "on", "up", "over", "out", "in", "away", "back", "down", "after", "of", "own", "it", "to", "for", "with", "about", "into", "around"]);
const DOUBLE_2SYL = new Set(["begin", "forget", "prefer", "regret", "admit", "commit", "occur", "refer", "control", "permit", "upset", "submit", "omit", "transmit", "deter", "fulfil", "compel", "propel", "expel", "rebel", "patrol", "equip", "acquit"]);
const SPECIAL: Record<string, string[]> = {
  be: ["be", "is", "am", "are", "was", "were", "been", "being"],
  have: ["have", "has", "had", "having"],
  do: ["do", "does", "did", "done", "doing"],
};

/** stop → stopp(ed/ing); visit stays visit. One-syllable consonant-vowel-consonant words, plus a few stressed two-syllable ones. */
function doubled(w: string): string {
  const oneSyl = (w.match(/[aeiou]+/g) ?? []).length === 1;
  if ((oneSyl || DOUBLE_2SYL.has(w)) && /[^aeiou][aeiou][bcdfgklmnprstvz]$/.test(w)) return w + w[w.length - 1];
  if (/([^aeiou][aeiou]|ue)l$/.test(w)) return w + "l"; // British English: travel → travelled, fuel → fuelled
  return w;
}

/** The -ed form of a regular verb: stopped, studied, moved, visited. */
export function regularPast(w: string): string {
  return CONS.test(w) ? w.slice(0, -1) + "ied" : w.endsWith("e") ? w + "d" : doubled(w) + "ed";
}

function verbForms(w: string, irregular: Record<string, string[]>): string[] {
  if (SPECIAL[w]) return SPECIAL[w];
  const d = doubled(w);
  const third = CONS.test(w) ? w.slice(0, -1) + "ies" : /(s|sh|ch|x|z|o)$/.test(w) ? w + "es" : w + "s";
  const past = irregular[w] ?? [regularPast(w)];
  const ing = w.endsWith("ie") ? w.slice(0, -2) + "ying" : w.endsWith("e") && !w.endsWith("ee") ? w.slice(0, -1) + "ing" : d + "ing";
  const single = /[^s]s$/.test(w) ? [w.slice(0, -1)] : []; // materials → material
  return [w, third, ...past, ing, ...single];
}

/** All forms of a word or phrase: the first word changes (rely on → relies on, relied on…),
    and a noun at the end may be singular or plural (raw materials → raw material). */
export function wordForms(phrase: string, irregular: Record<string, string[]> = {}): string[] {
  const words = phrase.trim().toLowerCase().split(/\s+/);
  const [first, ...rest] = words;
  if (rest.length === 2 && rest[0] === "and") { // toss and turn → tossed and turned
    const b = verbForms(rest[1], irregular);
    return Array.from(new Set(verbForms(first, irregular).flatMap(fa => b.map(fb => `${fa} and ${fb}`))));
  }
  const tails = [rest.join(" ")];
  const last = rest[rest.length - 1];
  if (last && !PARTICLES.has(last)) tails.push([...rest.slice(0, -1), /[^s]s$/.test(last) ? last.slice(0, -1) : last + "s"].join(" "));
  const out = verbForms(first, irregular).flatMap(f => tails.map(tl => (tl ? f + " " + tl : f)));
  return Array.from(new Set(out));
}
