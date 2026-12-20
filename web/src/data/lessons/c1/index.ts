import type { Lesson } from "@/lib/types";
import { lesson as narrativeTenses } from "./narrative-tenses";
import { lesson as inversion } from "./inversion";
import { lesson as cleftSentences } from "./cleft-sentences";
import { lesson as hedging } from "./hedging";

const withTopics = (l: Lesson): Lesson => ({ ...l, exercises: l.exercises.map(e => ({ ...e, questions: e.questions.map(q => ({ ...q, topic: q.topic ?? l.title[0] })) })) });
export const LESSONS_C1: Lesson[] = [narrativeTenses, inversion, cleftSentences, hedging].map(withTopics);
