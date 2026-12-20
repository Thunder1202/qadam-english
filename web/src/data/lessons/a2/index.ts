import type { Lesson } from "@/lib/types";
import { lesson as simpleContinuous } from "./simple-continuous";
import { lesson as comparatives } from "./comparatives";
import { lesson as superlatives } from "./superlatives";
import { lesson as pastContinuous } from "./past-continuous";
import { lesson as quantities } from "./quantities";
import { lesson as presentPerfectEver } from "./present-perfect-ever";

/** Every question gets its lesson's title as its topic, so reviews can report results by topic. */
const withTopics = (l: Lesson): Lesson => ({ ...l, exercises: l.exercises.map(e => ({ ...e, questions: e.questions.map(q => ({ ...q, topic: q.topic ?? l.title[0] })) })) });

/** A2 lessons, index = unit - 1. */
export const LESSONS_A2: Lesson[] = [simpleContinuous, comparatives, superlatives, pastContinuous, quantities, presentPerfectEver].map(withTopics);
