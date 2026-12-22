/* Reading: one original text per unit, written for this site, with questions that test understanding.
   Every fact question carries `ev`: the exact words in the text that prove the answer (tests check they are there). */
export interface ReadingQ {
  q: string; qUz?: string;
  options: string[];   // options[0] is the right answer; the page mixes them
  ev?: string;         // the proof in the text; none for "main idea" and "Not given" questions
  fixed?: string[];    // True / False / Not given: always shown in this order
}
export interface Reading { title: string; text: string; words: { en: string; uz: string }[]; questions: ReadingQ[] }

export const TFN = ["True", "False", "Not given"];

/** One reading: paragraphs are split by an empty line; words are "english = uzbek; …" in the form used in the text. */
export const R = (title: string, text: string, words: string, questions: ReadingQ[]): Reading => ({
  title, text: text.trim(), questions,
  words: words.split(";").map(w => { const [en, uz] = w.split("="); return { en: en.trim(), uz: (uz ?? "").trim() }; }),
});
/** Choose one of three. */
export const Q = (q: string, qUz: string, options: string[], ev?: string): ReadingQ => ({ q, qUz: qUz || undefined, options, ev });
/** True or false? From B1 on, "Not given" is a choice too. */
export const T = (q: string, qUz: string, right: boolean, ev: string): ReadingQ => ({ q, qUz: qUz || undefined, options: right ? ["True", "False"] : ["False", "True"], ev, fixed: TFN.slice(0, 2) });
export const T3 = (q: string, qUz: string, right: "T" | "F" | "NG", ev?: string): ReadingQ => {
  const r = right === "T" ? "True" : right === "F" ? "False" : "Not given";
  return { q, qUz: qUz || undefined, options: [r, ...TFN.filter(x => x !== r)], ev, fixed: TFN };
};
