import type { Lesson } from "@/lib/types";
import { lesson as toBe } from "./to-be";
import { lesson as haveGot } from "./have-got";
import { lesson as articlesPlurals } from "./articles-plurals";

/** Every question gets its lesson's title as its topic, so reviews can report results by topic. */
const withTopics = (l: Lesson): Lesson => ({ ...l, exercises: l.exercises.map(e => ({ ...e, questions: e.questions.map(q => ({ ...q, topic: q.topic ?? l.title[0] })) })) });

/** A1 lessons, index = unit - 1. */
export const LESSONS_A1: Lesson[] = [toBe, haveGot, articlesPlurals].map(withTopics);
