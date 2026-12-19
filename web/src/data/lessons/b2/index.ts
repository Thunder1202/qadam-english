import type { Lesson } from "@/lib/types";
import { lesson as presentPerfectContinuous } from "./present-perfect-continuous";
import { lesson as pastPerfect } from "./past-perfect";
import { lesson as modalsDeduction } from "./modals-deduction";
import { lesson as thirdConditional } from "./third-conditional";
import { lesson as haveDone } from "./have-something-done";
import { lesson as futurePerfect } from "./future-perfect";
import { lesson as reportingVerbs } from "./reporting-verbs";
import { lesson as ingOrTo } from "./ing-or-to";
import { lesson as passiveAll } from "./passive-all";
import { lesson as relativeClauses } from "./relative-clauses";
import { lesson as contrastLinkers } from "./contrast-linkers";
import { lesson as shouldHave } from "./should-have";
import { lesson as mixedConditionals } from "./mixed-conditionals";
import { lesson as phrasalVerbs } from "./phrasal-verbs";
import { lesson as soSuch } from "./so-such-too-enough";
import { lesson as participleClauses } from "./participle-clauses";
import { lesson as emphasisCleft } from "./emphasis-cleft";
import { lesson as discourseMarkers } from "./discourse-markers";

/** Every question gets its lesson's title as its topic, so reviews can report results by topic. */
function withTopics(l: Lesson): Lesson {
  return { ...l, exercises: l.exercises.map(e => ({ ...e, questions: e.questions.map(q => ({ ...q, topic: q.topic ?? l.title[0] })) })) };
}

/** B2 lessons, index = unit - 1. A B2 unit opens only once its lesson is here. */
export const LESSONS_B2: Lesson[] = ([presentPerfectContinuous, pastPerfect, modalsDeduction, thirdConditional, haveDone, futurePerfect, reportingVerbs, ingOrTo, passiveAll, relativeClauses, contrastLinkers, shouldHave, mixedConditionals, phrasalVerbs, soSuch, participleClauses, emphasisCleft, discourseMarkers] as Lesson[]).map(withTopics);
