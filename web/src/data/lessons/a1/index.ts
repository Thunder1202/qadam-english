import type { Lesson } from "@/lib/types";
import { lesson as toBe } from "./to-be";
import { lesson as haveGot } from "./have-got";
import { lesson as articlesPlurals } from "./articles-plurals";
import { lesson as thereIs } from "./there-is";
import { lesson as presentSimple1 } from "./present-simple-1";
import { lesson as presentSimple2 } from "./present-simple-2";
import { lesson as likeSomeAny } from "./like-some-any";
import { lesson as questionsFrequency } from "./questions-frequency";
import { lesson as can } from "./can";
import { lesson as likeIng } from "./like-ing";
import { lesson as imperatives } from "./imperatives";
import { lesson as presentContinuous } from "./present-continuous";
import { lesson as adjectives } from "./adjectives";
import { lesson as timePrepositions } from "./time-prepositions";
import { lesson as wasWere } from "./was-were";
import { lesson as pastSimpleEd } from "./past-simple-ed";
import { lesson as pastSimpleIrregular } from "./past-simple-irregular";
import { lesson as goingTo } from "./going-to";

/** Every question gets its lesson's title as its topic, so reviews can report results by topic. */
const withTopics = (l: Lesson): Lesson => ({ ...l, exercises: l.exercises.map(e => ({ ...e, questions: e.questions.map(q => ({ ...q, topic: q.topic ?? l.title[0] })) })) });

/** A1 lessons, index = unit - 1. */
export const LESSONS_A1: Lesson[] = [toBe, haveGot, articlesPlurals, thereIs, presentSimple1, presentSimple2, likeSomeAny, questionsFrequency, can, likeIng, imperatives, presentContinuous, adjectives, timePrepositions, wasWere, pastSimpleEd, pastSimpleIrregular, goingTo].map(withTopics);
