/* Fair answer checking: capitals, punctuation, extra spaces and curly apostrophes never count as mistakes,
   and short forms equal full forms. Spelling, word order and the verb form must still be exact.
   Both the student's answer and every accepted answer go through the same normalize(), so an
   ambiguous short form ('s = is / has / possessive) is still compared fairly. */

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

export function normalize(s: string): string {
  let t = " " + String(s).toLowerCase().replace(/[’‘`´ʼ]/g, "'") + " ";
  for (const [re, to] of RULES) t = t.replace(re, to);
  return t.replace(/[^a-z0-9' ]+/g, " ").replace(/'/g, "").replace(/\s+/g, " ").trim();
}

export function isRight(given: string, accepted: string[]): boolean {
  const g = normalize(given);
  return g.length > 0 && accepted.some(a => normalize(a) === g);
}
