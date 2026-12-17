/* Extra help on word cards: which words are verbs, and their three forms (V1 · V2 · V3). */
import { VERBS } from "@/data/verbs";
import { regularPast } from "./sentence";
import type { Word } from "@/data/content-types";

const IRREGULAR = new Map(VERBS.map(v => [v.v1, v]));

/** A word is a verb when its Uzbek meaning is a verb (ends in -moq): inherit = meros qilib olmoq. */
export const isVerbWord = (w: Pick<Word, "en" | "uz">): boolean => /moq(?![\p{L}ʻʼ])/u.test(w.uz);

/** Irregular verbs that are not on the Irregular verbs page. */
const MORE: Record<string, [string, string]> = { grind: ["ground", "ground"], dwell: ["dwelt / dwelled", "dwelt / dwelled"] };
/** over-, fore-, up-… + an irregular verb: foresee → foresaw, upsell → upsold, oversleep → overslept. */
const PREFIXES = ["over", "under", "fore", "mis", "up", "out", "with", "re"];
const NOT_COMPOUND = new Set(["relay"]); // re + lay, but relay → relayed

function irregularForms(w: string): [string, string] | null {
  const v = IRREGULAR.get(w);
  if (v) return [v.v2, v.v3];
  if (MORE[w]) return MORE[w];
  if (NOT_COMPOUND.has(w)) return null;
  for (const p of PREFIXES) {
    const base = w.startsWith(p) ? w.slice(p.length) : "";
    const b = base.length > 2 ? IRREGULAR.get(base) ?? null : null;
    if (b) return [prefixed(p, b.v2), prefixed(p, b.v3)];
  }
  return null;
}
const prefixed = (p: string, forms: string) => forms.split(" / ").map(f => p + f).join(" / ");

function headForms(head: string): [string, string] {
  return irregularForms(head) ?? [regularPast(head), regularPast(head)];
}

/** V1 · V2 · V3 of a verb or phrase: the first verb changes, the rest stays (bring up → brought up). */
export function verbParts(phrase: string): [string, string, string] {
  const words = phrase.trim().split(/\s+/);
  if (words.length === 3 && words[1] === "and") { // toss and turn → tossed and turned
    const [a2, a3] = headForms(words[0]), [b2, b3] = headForms(words[2]);
    return [phrase, `${a2} and ${b2}`, `${a3} and ${b3}`];
  }
  const [head, ...rest] = words;
  const tail = rest.length ? " " + rest.join(" ") : "";
  const [v2, v3] = headForms(head.toLowerCase());
  return [phrase, v2 + tail, v3 + tail];
}
