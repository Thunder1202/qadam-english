export interface Word { en: string; uz: string; ex: string }
export interface WritingType { name: string; nameUz: string; plan: string[]; phrases: string[] }
export interface Listen {
  title: string; page: string; mp3: string | null;
  questions: { q: string; options: string[] }[]; // options[0] is the right answer
  words: { en: string; uz: string }[];
}
export interface B1Unit {
  n: number; title: string; open: boolean;
  words?: Word[]; listen?: Listen; writing?: { type: string; prompt: string; promptUz: string };
}
