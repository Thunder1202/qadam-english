/* A2 content (Elementary). Units fill in as they are written; a unit opens once its grammar, words, listening and writing exist.
   Plan: docs/superpowers/specs/2026-12-19-a1-a2-levels-design.md */
import type { B1Unit, WritingType } from "./content-types";

/** A2 writing types; a type missing here falls back to B1's (email, story…). */
export const A2_WRITING_TYPES: Record<string, WritingType> = {};

export const A2_TITLES = ["New Friends", "City Life", "The Best in the World", "A Strange Day", "Let's Cook!", "Have You Ever…?", "The Future", "Rules", "Healthy Life", "Dream Jobs", "Sport", "My Phone and Me", "Holiday Plans", "Nature", "Feelings", "Shopping Online", "People I Admire", "Celebrations"];

export const A2: B1Unit[] = A2_TITLES.map((title, i) => ({ n: i + 1, title, open: false }));
