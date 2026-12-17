/* Shared types for lessons, practice and progress.
   Text fields may use light markup: **bold**, *italic*, ~~struck~~ (wrong forms). */

/** [English, Uzbek] */
export type Pair = [en: string, uz: string];

export type QuestionKind =
  | "type"        // one word/phrase into a blank: prompt has ___ ; accepted = the missing word(s)
  | "full"        // rewrite the whole sentence (make negative, make a question…): accepted = full sentences
  | "choose"      // pick one option: options = all choices, accepted = [the right option]
  | "mistake"     // prompt = a sentence with ONE wrong word; badIndex = its index in prompt.split(" "); accepted = the right word(s)
  | "order"       // words = chunks in a jumbled order; accepted = the full right sentence(s)
  | "rightwrong"  // prompt = a sentence; accepted = ["right"] or ["wrong"]
  | "translate";  // prompt = an Uzbek sentence; accepted = English sentences

export interface Question {
  id: string;            // unique inside the lesson, e.g. "ps-e1-q3"
  kind: QuestionKind;
  prompt: string;
  accepted: string[];
  options?: string[];
  words?: string[];
  badIndex?: number;
  hint: Pair;            // nudge shown after the FIRST wrong try. Must NOT give the answer away.
  why: Pair;             // the rule, shown when right or after the second wrong try
  tr: string;            // Uzbek translation of the (correct) sentence; for "translate": the English meaning
  twinId?: string;       // optional: a question with the same rule to ask when this one comes back
  topic?: string;        // lesson id; filled in automatically by the lesson loader
}

export interface Exercise {
  id: string;            // e.g. "ps-e1"
  title: Pair;
  instr: Pair;           // instruction for the student
  questions: Question[];
}

export type FormRow = { form: "+" | "-" | "?"; formula: string; example: string; uz?: string };

export type Block =
  | { t: "p"; en: string; uz: string }                                  // explanation paragraph
  | { t: "formula"; title?: Pair; rows: FormRow[] }                     // +/−/? formula table
  | { t: "example"; en: string; uz: string; why: Pair }                 // example sentence + why it's here
  | { t: "table"; caption?: Pair; head: string[]; rows: string[][] }    // any table
  | { t: "steps"; title: Pair; en: string[]; uz: string[] }             // step-by-step building
  | { t: "diff"; en: string[]; uz: string[] }                           // "What's the difference?" box
  | { t: "mistake"; wrong: string; right: string; why: Pair }           // common mistake
  | { t: "words"; items: [en: string, uz: string][] }                   // hard words for this section
  | { t: "note"; tone: "tip" | "warn" | "rule"; en: string; uz: string };

export interface Section {
  id: "what" | "built" | "forms" | "more" | "exceptions" | "use" | "signals" | "uzbek" | "mistakes" | "summary";
  title: Pair;
  blocks: Block[];
}

export interface Lesson {
  id: string;            // "to-be", "present-simple", "present-continuous", "simple-vs-continuous", "past-simple", "past-continuous"
  n: number;             // 1..6 in B1
  title: Pair;           // ["Past Simple", "Oʻtgan oddiy zamon"]
  summary: Pair;         // one sentence: what you will learn
  glossary: Record<string, string>; // hard English words used in the lesson → Uzbek (tap-to-translate)
  sections: Section[];
  exercises: Exercise[];
}

export interface Attempt {
  qid: string;
  tries: string[];       // what the student gave each time
  result: "first" | "second" | "shown" | "pending"; // pending = one wrong try so far
  practiceOnly: boolean; // a returning question: never changes the score
  at: number;
}
