"use client";
import { lk } from "@/lib/level";
import Link from "next/link";
import { use, useEffect, useMemo, useRef, useState } from "react";
import { Shell } from "@/components/Shell";
import { UnitGate } from "@/components/units/UnitGate";
import { Prompt, QuestionInput } from "@/components/practice/QuestionInput";
import { Feedback, type Fb } from "@/components/practice/Feedback";
import { Rich } from "@/components/lesson/Rich";
import { lessonFor } from "@/data/content";
import { shortLesson, usesShortTest } from "@/lib/shortTest";
import { useCourse, useProgress, useUserValue, useLevel } from "@/lib/hooks";
import { answer, attempts, current, firstTryScore, goTo, passesMark, practiseOnly, restart, startSession, type Session } from "@/lib/practice";
import { withStep } from "@/lib/progress";
import type { Attempt, Block } from "@/lib/types";

const PASS_PCT = 90;

function Practice({ n }: { n: number }) {
  const lv = useLevel();
  const course = useCourse();
  const full = lessonFor(lv, n)!;
  const l = useMemo(() => (usesShortTest(lv, n, course.start) ? shortLesson(full) : full), [lv, n, course.start, full]);
  const all = useMemo(() => l.exercises.flatMap(e => e.questions), [l]);
  const [saved, save, ready] = useUserValue<Attempt[]>(lk(lv, `grammar-u${n}`), []);
  const [p, setP] = useProgress(lv);
  const [s, setS] = useState<Session | null>(null);
  const [fb, setFb] = useState<Fb | null>(null);
  const [view, setView] = useState<"work" | "results">("work");
  const top = useRef<HTMLDivElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (fb) (nextBtn.current ?? document.querySelector(".fb"))?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [fb]);

  useEffect(() => {
    if (!ready || !course.ready || s) return; // wait for the starting level: it decides full or short test
    const st = startSession(l.exercises, saved);
    setS(st);
    if (st.queues.every(q => !q.length)) setView("results");
  }, [ready, course.ready, saved, s, l]);

  const scored = s ? Object.values(s.scored) : [];
  const decided = scored.filter(a => a.result !== "pending");
  const count = (r: Attempt["result"]) => decided.filter(a => a.result === r).length;
  const score = s ? firstTryScore(s) : { right: 0, total: 0, pct: 0 };
  const allDecided = decided.length === all.length;
  const pct = allDecided ? score.pct : 0;
  const passed = allDecided && passesMark(score.right, all.length);

  // Save the step result for the Supervisor and the strict order, once every question has its scored answer.
  useEffect(() => {
    if (!allDecided) return;
    const old = p.units[n]?.grammar;
    if (old && old.score === score.right && old.total === all.length) return;
    setP(withStep(p, n, "grammar", { passed, score: score.right, total: all.length, tries: 1, at: Date.now(), detail: { first: count("first"), second: count("second"), shown: count("shown") } }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allDecided, score.right]);

  if (!s) return <div aria-busy="true" />;

  const cur = current(s);
  const q = fb && fb.kind !== "tryAgain" ? fb.q : cur?.q;
  const exIdx = s.ex;
  const ex = l.exercises[exIdx];
  const exDone = (i: number) => l.exercises[i].questions.every(qq => s.scored[qq.id] && s.scored[qq.id].result !== "pending");
  const practiceOnly = fb ? fb.practiceOnly : !!cur?.practiceOnly;

  function submit(given: string) {
    if (!s || !cur) return;
    const r = answer(s, given);
    const a = r.s.live && r.outcome === "tryAgain" && cur.practiceOnly ? r.s.live : cur.practiceOnly ? r.s.log[r.s.log.length - 1] : r.s.scored[cur.q.id];
    setS(r.s);
    save(attempts(r.s));
    setFb({ kind: r.outcome, q: cur.q, tries: a?.tries ?? [given], practiceOnly: cur.practiceOnly, secondTry: cur.tryNo === 2 });
  }
  function next() {
    setFb(null);
    if (s && s.queues.every(x => !x.length)) setView("results");
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  const firstFormula = l.sections.flatMap(x => x.blocks).find((b): b is Extract<Block, { t: "formula" }> => b.t === "formula");
  const hard = decided.filter(a => a.result !== "first");

  const header = (
    <div className="pr-top" ref={top}>
      <div><Link className="back-link" href={`/${lv}/${n}/grammar`}>← Back to the lesson</Link><h1>Practice: {l.title[0]}</h1><p>Two tries for each question. Only the first try counts. · Faqat birinchi urinish hisoblanadi.</p></div>
    </div>
  );

  if (view === "results") return (
    <>
      {header}
      <div className="results">
        <div className="res-hero">
          <div className="girih" />
          <div className="res-star star">{allDecided ? `${pct}%` : "…"}</div>
          <div>
            <h2>{passed ? "Passed! Grammar is done." : allDecided ? "Not passed yet" : "Not finished"}</h2>
            <p>{score.right} of {all.length} right on the first try. You need {PASS_PCT}% to pass.<br />
              <span lang="uz">{passed ? "Oʻtdingiz! Grammatika tugadi." : `Oʻtish uchun ${PASS_PCT}% kerak.`}</span></p>
            {!passed && allDecided && <p>Your first-try answers are saved and canʼt change. Read the lesson again and ask your Supervisor to reset this practice. <span lang="uz">Nazoratchingizdan qayta ochib berishni soʻrang.</span></p>}
          </div>
        </div>
        <div className="panel">
          <h3 style={{ marginBottom: 12 }}>Each exercise · Har bir mashq</h3>
          <div className="exbars">{l.exercises.map(e => {
            const qs = e.questions, r = qs.filter(qq => s.scored[qq.id]?.result === "first").length;
            return <div key={e.id}><span>{e.title[0]}</span><span className="bar"><i style={{ width: `${(r / qs.length) * 100}%` }} /></span><b>{r}/{qs.length}</b></div>;
          })}</div>
          <div className="stat-list" style={{ marginTop: 18 }}>
            <div><span className="muted">Right on the 1st try</span><b>{count("first")}</b></div>
            <div><span className="muted">Right on the 2nd try</span><b>{count("second")}</b></div>
            <div><span className="muted">Answer shown</span><b>{count("shown")}</b></div>
          </div>
        </div>
        <div className="qbtns">
          {hard.length > 0 && <button className="btn" type="button" onClick={() => { setS(practiseOnly(s, hard.map(a => a.qid))); setView("work"); }}>Practise the hard ones again ({hard.length})</button>}
          <button className="btn ghost" type="button" onClick={() => { setS(restart(s)); setView("work"); }}>Do it all again (practice only)</button>
          <Link className="btn ghost" href={`/${lv}/${n}`} data-main-action>Back to Unit {n}</Link>
        </div>
      </div>
    </>
  );

  return (
    <>
      {header}
      <div className="exnav" role="tablist" aria-label="Exercises">
        {l.exercises.map((e, i) => (
          <button key={e.id} type="button" role="tab" aria-selected={i === exIdx} className={`${i === exIdx ? "on" : ""} ${exDone(i) ? "fin" : ""}`}
            onClick={() => { setFb(null); setS(goTo(s, i)); }}>{i + 1}<span>{e.title[0].replace(/^Exercise \d+[:.]?\s*/, "").slice(0, 22)}</span></button>
        ))}
      </div>
      <div className="bar" style={{ height: 10, marginBottom: 10 }} aria-label={`${decided.length} of ${all.length} answered`}><i style={{ width: `${(decided.length / all.length) * 100}%` }} /></div>
      <div className="counters">
        <div className="cnt r">1st try <b>{count("first")}</b></div>
        <div className="cnt">2nd try <b>{count("second")}</b></div>
        <div className="cnt x">Shown <b>{count("shown")}</b></div>
        <div className="cnt">First-try score <b>{score.pct}%</b></div>
      </div>

      <div className="pr-layout">
        <div className="qcard">
          {q ? <>
            <div className="qmeta">
              <h3>{ex.title[0]}</h3>
              {practiceOnly ? <span className="tag s">Practice only · score wonʼt change</span> : <span className="tag">{cur?.tryNo === 2 && !fb ? "Try 2 of 2" : fb?.kind === "tryAgain" ? "Try 2 of 2" : "Try 1 of 2"}</span>}
            </div>
            <p className="instr"><Rich text={ex.instr[0]} /><span className="uzt" lang="uz"><Rich text={ex.instr[1]} /></span></p>
            <Prompt q={q} />
            {q.kind === "order" && <p className="muted" style={{ marginTop: 0 }}>Put the words in order · Soʻzlarni tartib bilan qoʻying</p>}
            <QuestionInput key={q.id + (fb?.kind ?? "") + (cur?.tryNo ?? "")} q={q} tryNo={cur?.tryNo ?? 1} disabled={!!fb && fb.kind !== "tryAgain"} submit={submit} />
            {fb && <Feedback fb={fb} />}
            {fb && fb.kind !== "tryAgain" && <div className="qbtns"><button ref={nextBtn} className="btn" type="button" onClick={next} autoFocus data-main-action>Next →</button></div>}
          </> : <div style={{ textAlign: "center", padding: "40px 0" }}>
            <h3>Exercise {exIdx + 1} done ✓</h3>
            {s.queues.some(x => x.length)
              ? <button className="btn" type="button" style={{ marginTop: 16 }} onClick={() => setS(goTo(s, s.queues.findIndex(x => x.length)))} data-main-action>Next exercise →</button>
              : <button className="btn" type="button" style={{ marginTop: 16 }} onClick={() => setView("results")} data-main-action>See results</button>}
          </div>}
        </div>
        <aside>
          {firstFormula && <div className="aside-card"><h4>Formula</h4><div className="mini-f">{firstFormula.rows.map((r, i) => <div key={i}><span className={`form-ic ${r.form === "+" ? "f-pos" : r.form === "-" ? "f-neg" : "f-q"}`}>{r.form === "-" ? "−" : r.form}</span><span><Rich text={r.formula} /></span></div>)}</div></div>}
          {hard.length > 0 && <div className="aside-card"><h4>To remember · Eslab qoling</h4><div className="hardlist">{hard.slice(-4).map(a => { const hq = all.find(x => x.id === a.qid)!; return <div key={a.qid}><Rich text={hq.prompt.slice(0, 60)} /> → <b>{hq.accepted[0]}</b></div>; })}</div></div>}
        </aside>
      </div>
    </>
  );
}

export default function Page({ params }: { params: Promise<{ unit: string }> }) {
  const lv = useLevel();
  const n = Number(use(params).unit);
  return <Shell><UnitGate unit={n}>{lessonFor(lv, n) ? <Practice n={n} /> : <p>No lesson yet.</p>}</UnitGate></Shell>;
}
