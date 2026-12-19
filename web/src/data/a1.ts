/* A1 content (Beginner). Units fill in as they are written; a unit opens once its grammar, words, listening and writing exist.
   Plan: docs/superpowers/specs/2026-12-19-a1-a2-levels-design.md */
import type { B1Unit } from "./content-types";

export const A1_TITLES = ["Hello!", "My Family", "My Things", "My Home", "My Day", "His Day, Her Day", "Food and Shopping", "At School", "I Can Swim!", "My Free Time", "Around Town", "What Are You Doing?", "What Do They Look Like?", "Birthdays and Holidays", "Yesterday", "What Did You Do?", "A Trip to Samarkand", "My Plans"];

export const A1: B1Unit[] = A1_TITLES.map((title, i) => ({ n: i + 1, title, open: false }));
