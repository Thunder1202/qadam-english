import type { Lesson } from "@/lib/types";

const withTopics = (l: Lesson): Lesson => ({ ...l, exercises: l.exercises.map(e => ({ ...e, questions: e.questions.map(q => ({ ...q, topic: q.topic ?? l.title[0] })) })) });
export const LESSONS_C1: Lesson[] = ([] as Lesson[]).map(withTopics);
