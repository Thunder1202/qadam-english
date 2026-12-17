import type { Lesson } from "@/lib/types";
import { lesson as presentPerfectContinuous } from "./present-perfect-continuous";
import { lesson as pastPerfect } from "./past-perfect";

/** Every question gets its lesson's title as its topic, so reviews can report results by topic. */
function withTopics(l: Lesson): Lesson {
  return { ...l, exercises: l.exercises.map(e => ({ ...e, questions: e.questions.map(q => ({ ...q, topic: q.topic ?? l.title[0] })) })) };
}

/** B2 lessons, index = unit - 1. A B2 unit opens only once its lesson is here. */
export const LESSONS_B2: Lesson[] = ([presentPerfectContinuous, pastPerfect] as Lesson[]).map(withTopics);
