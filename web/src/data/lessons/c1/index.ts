import type { Lesson } from "@/lib/types";
import { lesson as narrativeTenses } from "./narrative-tenses";
import { lesson as inversion } from "./inversion";
import { lesson as cleftSentences } from "./cleft-sentences";
import { lesson as hedging } from "./hedging";
import { lesson as participleClauses } from "./participle-clauses";
import { lesson as speculation } from "./speculation";
import { lesson as passiveReporting } from "./passive-reporting";
import { lesson as subjunctive } from "./subjunctive";
import { lesson as theMore } from "./the-more";
import { lesson as invertedConditionals } from "./inverted-conditionals";
import { lesson as ellipsis } from "./ellipsis";
import { lesson as nounPhrases } from "./noun-phrases";

const withTopics = (l: Lesson): Lesson => ({ ...l, exercises: l.exercises.map(e => ({ ...e, questions: e.questions.map(q => ({ ...q, topic: q.topic ?? l.title[0] })) })) });
export const LESSONS_C1: Lesson[] = [narrativeTenses, inversion, cleftSentences, hedging, participleClauses, speculation, passiveReporting, subjunctive, theMore, invertedConditionals, ellipsis, nounPhrases].map(withTopics);
