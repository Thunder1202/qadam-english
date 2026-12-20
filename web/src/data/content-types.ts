export interface Word { en: string; uz: string; ex: string; exUz?: string } // exUz = the example sentence in Uzbek
export interface WritingType {
  name: string; nameUz: string; plan: string[]; phrases: string[];
  planUz: string[];          // the plan in Uzbek, line by line
  phrasesUz: string[];       // what each useful phrase means
  example: { task: string; text: string }; // a model answer on another topic (so it can't be copied)
}
export interface Listen {
  title: string; page: string; mp3: string | null;
  video?: string; // an embed address (TED, YouTube): shown instead of audio; the student ticks that they watched it all
  questions: { q: string; qUz?: string; options: string[] }[]; // options[0] is the right answer; qUz = the question in Uzbek
  words: { en: string; uz: string }[];
}
export interface B1Unit {
  n: number; title: string; open: boolean;
  words?: Word[]; listen?: Listen; writing?: { type: string; prompt: string; promptUz: string };
}
