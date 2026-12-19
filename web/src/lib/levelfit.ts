/* Level fit: does a text use words the student already knows? The 95% rule from plan/02-quality-rules.md,
   applied to A1/A2 lessons (design: docs/superpowers/specs/2026-12-19-a1-a2-levels-design.md, "Checking the level"). */
import { VERBS, splitForms } from "@/data/verbs";

const IRREGULAR = new Map<string, string>();
for (const v of VERBS) for (const f of [...splitForms(v.v2), ...splitForms(v.v3)]) if (!IRREGULAR.has(f)) IRREGULAR.set(f, v.v1);
for (const [f, b] of Object.entries({ am: "be", is: "be", are: "be", being: "be", children: "child", men: "man", women: "woman", people: "person", feet: "foot", teeth: "tooth", mice: "mouse", better: "good", best: "good", worse: "bad", worst: "bad", has: "have", does: "do", me: "i", him: "he", her: "she", us: "we", them: "they" }))
  IRREGULAR.set(f, b);

/** Every form a word might come from: plays → play, watches → watch, running → run, went → go, bigger → big, happiest → happy. */
export function baseForms(word: string): string[] {
  const w = word.toLowerCase();
  const out = new Set([w]);
  const add = (s: string) => { if (s.length > 1) out.add(s); };
  const undouble = (s: string) => (s.length > 2 && s[s.length - 1] === s[s.length - 2] ? s.slice(0, -1) : s);
  if (IRREGULAR.has(w)) add(IRREGULAR.get(w)!);
  if (w.endsWith("ies")) add(w.slice(0, -3) + "y");
  if (w.endsWith("es")) add(w.slice(0, -2));
  if (w.endsWith("s")) add(w.slice(0, -1));
  if (w.endsWith("ied")) add(w.slice(0, -3) + "y");
  if (w.endsWith("ed")) { add(w.slice(0, -2)); add(w.slice(0, -1)); add(undouble(w.slice(0, -2))); }
  if (w.endsWith("ing")) { const s = w.slice(0, -3); add(s); add(s + "e"); add(undouble(s)); }
  for (const suf of ["er", "est"]) if (w.endsWith(suf)) {
    const s = w.slice(0, -suf.length);
    add(s); add(s + "e"); add(undouble(s)); if (s.endsWith("i")) add(s.slice(0, -1) + "y");
  }
  if (w.endsWith("ily")) add(w.slice(0, -3) + "y");
  if (w.endsWith("ly")) add(w.slice(0, -2));
  return [...out];
}

/** The share of words in a text that are known (names and numbers count as known), and the unknown words. */
export function knownShare(text: string, known: Set<string>): { share: number; unknown: string[] } {
  const tokens = text.replace(/[’ʼ]/g, "'").match(/\d+(?:st|nd|rd|th)?\b|[A-Za-z]+(?:'[A-Za-z]+)?/g) ?? [];
  let total = 0;
  const unknown: string[] = [];
  for (const t of tokens) {
    if (/^\d/.test(t)) { total++; continue; }
    const word = t.replace(/^can't$/i, "can").replace(/^cannot$/i, "can").replace(/^won't$/i, "will").replace(/n't$/i, "").replace(/'(s|re|m|ll|ve|d)$/i, "");
    if (!word) continue;
    total++;
    const isKnown = baseForms(word).some(f => known.has(f));
    const isName = /^[A-Z]/.test(word) && !isKnown;
    if (!isKnown && !isName) unknown.push(word.toLowerCase());
  }
  return { share: total ? (total - unknown.length) / total : 1, unknown };
}
