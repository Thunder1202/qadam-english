import type { Lesson } from "@/lib/types";
import { lesson as toBe } from "./to-be";
import { lesson as presentSimple } from "./present-simple";
import { lesson as presentContinuous } from "./present-continuous";
import { lesson as simpleVsContinuous } from "./simple-vs-continuous";
import { lesson as pastSimple } from "./past-simple";
import { lesson as pastContinuous } from "./past-continuous";
import { lesson as presentPerfect } from "./present-perfect";
import { lesson as perfectVsPast } from "./perfect-vs-past";
import { lesson as futureForms } from "./future-forms";
import { lesson as comparatives } from "./comparatives";
import { lesson as modalVerbs } from "./modal-verbs";
import { lesson as articles } from "./articles";
import { lesson as quantifiers } from "./quantifiers";
import { lesson as usedTo } from "./used-to";
import { lesson as firstConditional } from "./first-conditional";
import { lesson as secondConditional } from "./second-conditional";
import { lesson as passive } from "./passive";
import { lesson as reportedSpeech } from "./reported-speech";

/** Every question gets its lesson's title as its topic, so reviews can report results by topic. */
function withTopics(l: Lesson): Lesson {
  return { ...l, exercises: l.exercises.map(e => ({ ...e, questions: e.questions.map(q => ({ ...q, topic: q.topic ?? l.title[0] })) })) };
}

/** B1 lessons, index = unit - 1. */
export const LESSONS: Lesson[] = [toBe, presentSimple, presentContinuous, simpleVsContinuous, pastSimple, pastContinuous, presentPerfect, perfectVsPast, futureForms, comparatives, modalVerbs, articles, quantifiers, usedTo, firstConditional, secondConditional, passive, reportedSpeech].map(withTopics);
export const lessonForUnit = (unit: number): Lesson | undefined => LESSONS[unit - 1];
