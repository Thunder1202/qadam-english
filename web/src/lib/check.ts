/* Fair answer checking: capitals, punctuation, extra spaces and curly apostrophes never count as mistakes,
   short forms equal full forms, and American spelling equals British spelling.
   Spelling, word order and the verb form must still be exact.
   Both the student's answer and every accepted answer go through the same normalize(). */
import { VERBS, splitForms } from "@/data/verbs";
import type { Question } from "./types";

const RULES: [RegExp, string][] = [
  [/\bwon'?t\b/g, "will not"],
  [/\bcan'?t\b/g, "cannot"],
  [/\bcan not\b/g, "cannot"],
  [/\bshan'?t\b/g, "shall not"],
  [/\b(do|does|did|is|are|was|were|has|have|had|could|would|should|must|need)n'?t\b/g, "$1 not"],
  [/\b(i)'?m\b/g, "i am"],
  [/'re\b/g, " are"],
  [/'ve\b/g, " have"],
  [/'ll\b/g, " will"],
  [/'s\b/g, " is"],
];

/** American → British. Only spellings: never a different word or verb form. */
const SPELLING: [RegExp, string][] = [
  [/\b(real|organ|apolog|recogn|critic|colon|special|memor|modern|emphas|minim|maxim|summar|personal)iz(e|es|ed|er|ers|ing|ation)\b/g, "$1is$2"],
  [/\b(travel|cancel|label|model)(ed|ing|er|ers)\b/g, "$1l$2"],
  [/\b(col|fav|neighb|behavi|hum|lab|hon)or(s|ed|ing|ite|ites|hood|ful)?\b/g, "$1our$2"],
  [/\b(cent|theat)er(s)?\b/g, "$1re$2"],
  [/\bpractic(e|es|ed|ing)\b/g, "practis$1"],
  [/\bgray\b/g, "grey"],
  [/\bprograms?\b/g, "programme"],
  [/\bprogrammes\b/g, "programme"],
];

const straight = (s: string) => String(s).toLowerCase().replace(/[’‘`´ʼ]/g, "'");

export function normalize(s: string): string {
  let t = " " + straight(s) + " ";
  for (const [re, to] of RULES) t = t.replace(re, to);
  for (const [re, to] of SPELLING) t = t.replace(re, to);
  return t.replace(/[^a-z0-9' ]+/g, " ").replace(/'/g, "").replace(/\s+/g, " ").trim();
}

const V3 = new Set(VERBS.flatMap(v => splitForms(v.v3)));
const V1 = new Set(VERBS.map(v => v.v1));
const isV3 = (w: string) => V3.has(w) || /^[a-z]{3,}ed$/.test(w);

/** What the student may have meant: 's can be *has* before a past participle, 'd can be *had* or *would*. */
function readings(given: string): string[] {
  const s = straight(given);
  const has = s.replace(/'s((?: (?:not|never|ever|just|already|also))*) ([a-z]+)/g, (all, mid: string, w: string) => (isV3(w) ? ` has${mid} ${w}` : all));
  const mixed = has.replace(/'d((?: (?:not|never|ever|just|already|also))*) ([a-z]+)/g, (_, mid: string, w: string) => ` ${isV3(w) && !V1.has(w) ? "had" : "would"}${mid} ${w}`);
  return [s, has, mixed, has.replace(/'d\b/g, " had"), has.replace(/'d\b/g, " would")].map(normalize);
}

/** In a translation these pairs mean the same thing, so either one is right. */
const SAME: [RegExp, string][] = [
  [/\b(mother|mom)\b/g, "mum"], [/\bfather\b/g, "dad"],
  [/\bgrandmother\b/g, "grandma"], [/\bgrandfather\b/g, "grandpa"],
  [/\bmovie(s?)\b/g, "film$1"], [/\btelevision\b/g, "tv"], [/\bbicycle(s?)\b/g, "bike$1"],
  [/\b(some|every|any)body\b/g, "$1one"], [/ oclock\b/g, ""],
];
const NUMBERS = "zero one two three four five six seven eight nine ten eleven twelve".split(" ");

function sameMeaning(t: string, uzbek: string): string {
  for (const [re, to] of SAME) t = t.replace(re, to);
  t = t.replace(/\b([0-9]|1[0-2])\b/g, n => NUMBERS[+n]);
  // aka / opa = older, uka / singil = younger: saying so is right, the opposite is not
  if (/(^|\s)(aka|opa)/i.test(uzbek)) t = t.replace(/\b(older|elder|big) (brother|sister)/g, "$2");
  if (/(^|\s)(uka|singl|singil)/i.test(uzbek)) t = t.replace(/\b(younger|little) (brother|sister)/g, "$2");
  return t;
}

export function isRight(given: string, accepted: string[], q?: Pick<Question, "kind" | "prompt">): boolean {
  if (!normalize(given)) return false;
  const last = (t: string) => (q?.kind === "translate" ? sameMeaning(t, q.prompt) : t);
  const mine = new Set(readings(given).map(last));
  return accepted.some(a => mine.has(last(normalize(a))));
}
