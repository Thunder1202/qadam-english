/* C1 content (content-map/05-C1.md, plus units 16-17 added so C1 has 18 units like every level).
   Listening is a TED talk, TED-Ed or YouTube video, played on the page; explanations are in English with an Uzbek glossary.
   Grammar lessons live in src/data/lessons/c1. */
import type { B1Unit, WritingType } from "./content-types";

/** C1 writing is 220-260 words (content map). */
export const C1_MIN_WORDS = 220;

export const C1_WRITING_TYPES: Record<string, WritingType> = {};

export const C1_TITLES = ["Identity", "Achievement", "What Really Matters", "The Future of Work", "Mind and Motivation", "Persuasion and Deception", "Justice", "Language and Thought", "Wealth and Inequality", "Science and Ethics", "Art and Society", "Global Cities", "History and the Silk Road", "Risk", "Media and Truth", "Exploration and Space", "Climate and the Planet", "Leadership"];

const UNITS: Omit<B1Unit, "title" | "open">[] = [
];

export const C1: B1Unit[] = C1_TITLES.map((title, i) => ({ n: i + 1, title, open: false, ...UNITS.find(u => u.n === i + 1) }));
