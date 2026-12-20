import type { Lesson } from "@/lib/types";
import { lesson as simpleContinuous } from "./simple-continuous";
import { lesson as comparatives } from "./comparatives";
import { lesson as superlatives } from "./superlatives";
import { lesson as pastContinuous } from "./past-continuous";
import { lesson as quantities } from "./quantities";
import { lesson as presentPerfectEver } from "./present-perfect-ever";
import { lesson as will } from "./will";
import { lesson as mustHaveTo } from "./must-have-to";
import { lesson as should } from "./should";
import { lesson as wantWouldLike } from "./want-would-like";
import { lesson as adverbsTooEnough } from "./adverbs-too-enough";
import { lesson as ingOrTo } from "./ing-or-to";
import { lesson as futureArrangements } from "./future-arrangements";
import { lesson as firstConditional } from "./first-conditional";
import { lesson as edIngMine } from "./ed-ing-mine";
import { lesson as phrasalRequests } from "./phrasal-requests";
import { lesson as relativeClauses } from "./relative-clauses";
import { lesson as presentPerfectJust } from "./present-perfect-just";

/** Every question gets its lesson's title as its topic, so reviews can report results by topic. */
const withTopics = (l: Lesson): Lesson => ({ ...l, exercises: l.exercises.map(e => ({ ...e, questions: e.questions.map(q => ({ ...q, topic: q.topic ?? l.title[0] })) })) });

/** A2 lessons, index = unit - 1. */
export const LESSONS_A2: Lesson[] = [simpleContinuous, comparatives, superlatives, pastContinuous, quantities, presentPerfectEver, will, mustHaveTo, should, wantWouldLike, adverbsTooEnough, ingOrTo, futureArrangements, firstConditional, edIngMine, phrasalRequests, relativeClauses, presentPerfectJust].map(withTopics);
