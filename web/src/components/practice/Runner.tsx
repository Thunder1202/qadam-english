"use client";
import { useEffect, useRef, useState } from "react";
import { Prompt, QuestionInput } from "./QuestionInput";
import { Feedback, type Fb } from "./Feedback";
import { Rich } from "../lesson/Rich";
import { answer, attempts, current, firstTryScore, startSession, type Session } from "@/lib/practice";
import type { Attempt, Exercise } from "@/lib/types";

/** The two-tries question flow for drills, review tests and the checkpoint.
    Saves every attempt through onSave; calls onFinish once every question has its scored answer. */
export function Runner({ exercises, saved, onSave, onFinish, label }: {
  exercises: Exercise[]; saved: Attempt[]; onSave: (a: Attempt[]) => void; onFinish: (s: Session) => void; label?: string;
}) {
  const [s, setS] = useState<Session>(() => startSession(exercises, saved));
  const [fb, setFb] = useState<Fb | null>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const finished = useRef(false);
  useEffect(() => { if (fb) (nextBtn.current ?? document.querySelector(".fb"))?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [fb]);

  const cur = current(s);
  const allDone = s.queues.every(q => !q.length);
  useEffect(() => { if (allDone && !fb && !finished.current) { finished.current = true; onFinish(s); } }, [allDone, fb, s, onFinish]);

  const total = exercises.reduce((a, e) => a + e.questions.length, 0);
  const decided = Object.values(s.scored).filter(a => a.result !== "pending");
  const score = firstTryScore(s);
  const q = fb && fb.kind !== "tryAgain" ? fb.q : cur?.q;
  const ex = exercises[s.ex];
  const practiceOnly = fb ? fb.practiceOnly : !!cur?.practiceOnly;

  function submit(given: string) {
    if (!cur) return;
    const r = answer(s, given);
    const a = cur.practiceOnly ? (r.outcome === "tryAgain" ? r.s.live : r.s.log[r.s.log.length - 1]) : r.s.scored[cur.q.id];
    setS(r.s); onSave(attempts(r.s));
    setFb({ kind: r.outcome, q: cur.q, tries: a?.tries ?? [given], practiceOnly: cur.practiceOnly, secondTry: cur.tryNo === 2 });
  }
  function next() {
    setFb(null);
    const n = current(s);
    if (!n && s.queues.some(x => x.length)) setS({ ...s, ex: s.queues.findIndex(x => x.length) });
  }
  if (!q) return null;

  return (
    <>
      <div className="bar" style={{ height: 10, marginBottom: 10 }} aria-label={`${decided.length} of ${total} answered`}><i style={{ width: `${(decided.length / total) * 100}%` }} /></div>
      <div className="counters">
        <div className="cnt r">1st try <b>{decided.filter(a => a.result === "first").length}</b></div>
        <div className="cnt">2nd try <b>{decided.filter(a => a.result === "second").length}</b></div>
        <div className="cnt x">Shown <b>{decided.filter(a => a.result === "shown").length}</b></div>
        <div className="cnt">First-try score <b>{score.pct}%</b></div>
      </div>
      <div className="qcard">
        <div className="qmeta">
          <h3>{label ?? ex.title[0]} · {Math.min(decided.length + 1, total)} of {total}</h3>
          {practiceOnly ? <span className="tag s">Practice only · score wonʼt change</span> : <span className="tag">{(cur?.tryNo === 2 && !fb) || fb?.kind === "tryAgain" ? "Try 2 of 2" : "Try 1 of 2"}</span>}
        </div>
        <p className="instr"><Rich text={ex.instr[0]} /><span className="uzt" lang="uz"><Rich text={ex.instr[1]} /></span></p>
        {q.topic && <span className="tag" style={{ marginBottom: 8 }}>{q.topic}</span>}
        <Prompt q={q} />
        <QuestionInput key={q.id + (fb?.kind ?? "") + (cur?.tryNo ?? "")} q={q} tryNo={cur?.tryNo ?? 1} disabled={!!fb && fb.kind !== "tryAgain"} submit={submit} />
        {fb && <Feedback fb={fb} />}
        {fb && fb.kind !== "tryAgain" && <div className="qbtns"><button ref={nextBtn} className="btn" type="button" onClick={next} autoFocus data-main-action>Next →</button></div>}
      </div>
    </>
  );
}
