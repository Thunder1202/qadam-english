"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { LockBox } from "../LockBox";
import { Runner } from "../practice/Runner";
import { TypedBox } from "../TypedBox";
import { UNITS, levelLock } from "@/data/content";
import { useLevel, useProgress, useUser, useUserValue } from "@/lib/hooks";
import { lk, LEVEL_CODE, type LevelId } from "@/lib/level";
import { checkpointLock, checkpointName, checkpointResult, checkpointUnits, reviewLock, withCheckpoint, withReview, REVIEW_AFTER } from "@/lib/progress";
import { buildCheckpoint, buildReview, REVIEW_PASS, topicScores, weakRound, weakTopics, type TopicScore } from "@/lib/review";
import { firstTryScore, passesMark } from "@/lib/practice";
import { emptyWriting, type WritingRecord } from "@/lib/steps";
import { finalSnapshot, typingReport, emptyStats } from "@/lib/typing";
import { writingReady } from "@/lib/writing";
import type { Attempt } from "@/lib/types";

export interface ReviewRecord { round: number; attempts: Attempt[]; done?: { pct: number; right: number; total: number; at: number; topics: TopicScore[] }; writing?: WritingRecord }
const empty = (): ReviewRecord => ({ round: 1, attempts: [] });
const CP_MIN = 60, CP_MAX = 80;

function Topics({ topics }: { topics: TopicScore[] }) {
  return <div className="exbars">{topics.map(t => <div key={t.topic}><span>{t.topic}</span><span className="bar"><i style={{ width: `${t.pct}%`, background: t.pct < 80 ? "var(--anor)" : undefined }} /></span><b>{t.pct}%</b></div>)}</div>;
}

function CheckpointWriting({ rec, save, units, lv }: { rec: ReviewRecord; save: (w: WritingRecord) => void; units: number[]; lv: LevelId }) {
  const w = rec.writing ?? emptyWriting();
  const [text, setText] = useState(w.text);
  const [stats, setStats] = useState(w.stats ?? emptyStats());
  const [tried, setTried] = useState(false);
  const words = useMemo(() => units.flatMap(u => UNITS[lv][u - 1].words ?? []), [units, lv]);
  const span = `${units[0]}–${units[units.length - 1]}`;
  const r = writingReady(text, words, CP_MIN);
  const tooLong = r.n > CP_MAX;
  if (w.submitted) return <div className="panel"><h3>Short writing ✓</h3><p style={{ whiteSpace: "pre-wrap" }}>{w.text}</p></div>;
  return (
    <div className="panel">
      <h3 style={{ marginBottom: 6 }}>Short writing · Qisqa yozuv</h3>
      <p style={{ marginTop: 0 }}>Write {CP_MIN}–{CP_MAX} words about <b>your favourite day in the last month</b>. Use at least 5 words from units {span}. Pasting is off.</p>
      <p className="uzt" lang="uz">Oxirgi bir oydagi eng yaxshi kuningiz haqida {CP_MIN}–{CP_MAX} soʻz yozing. {span}-unitlardan kamida 5 ta soʻz ishlating.</p>
      <TypedBox value={text} stats={stats} rows={7} label="Your short text" onChange={(t, s) => { setText(t); setStats(s); }} />
      <div className="counters" style={{ marginTop: 10 }}>
        <div className={`cnt ${r.need.words || tooLong ? "x" : "r"}`}>Words <b>{r.n}</b></div>
        <div className={`cnt ${r.need.unitWords ? "x" : "r"}`}>Unit words <b>{Math.min(r.used.length, 99)}/5</b></div>
      </div>
      {tried && (!r.ready || tooLong) && <p className="err" role="alert">{tooLong ? `Keep it short: at most ${CP_MAX} words.` : r.need.words ? `Write ${r.need.words} more words.` : `Use ${r.need.unitWords} more unit words.`}</p>}
      <div className="qbtns"><button className="btn" type="button" onClick={() => {
        setTried(true);
        if (!r.ready || tooLong) return;
        const st = finalSnapshot(stats, text, Date.now()), rep = typingReport(st, r.n);
        save({ text, stats: st, submitted: { at: Date.now(), words: r.n, flags: rep.flags, line: rep.line } });
      }}>Send · Yuborish</button></div>
    </div>
  );
}

export function ReviewFlow({ kind, n }: { kind: "review" | "checkpoint"; n?: number }) {
  const lv = useLevel();
  const user = useUser();
  const [p, setP] = useProgress(lv);
  const [b1] = useProgress("b1");
  const cn = n ?? 1;
  const key = lk(lv, kind === "review" ? `review-${n}` : cn === 1 ? "checkpoint" : `checkpoint-${cn}`);
  const [rec, setRec, ready] = useUserValue<ReviewRecord>(key, empty());
  const [weak, setWeak] = useState<{ seed: number; topics: string[] } | null>(null);
  const units = useMemo(() => kind === "review" ? [0, 1, 2].map(i => REVIEW_AFTER[n! - 1] - 2 + i) : checkpointUnits(cn), [kind, n, cn]);
  const span = `${units[0]}–${units[units.length - 1]}`;
  const exercises = useMemo(() => kind === "review" ? buildReview(units, { words: 12, grammar: 8, verbs: 0 }, rec.round, [], lv) : buildCheckpoint(rec.round, [], cn, lv),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [kind, n, rec.round, lv]);
  const questions = exercises.flatMap(e => e.questions);
  const title = kind === "review" ? `Review test ${n}` : checkpointName(cn);
  const lock = user?.role === "supervisor" ? null : levelLock(lv, b1) ?? (kind === "review" ? reviewLock(p, n!) : checkpointLock(p, cn));

  if (!ready) return <div aria-busy="true" />;
  const passedBefore = kind === "review" ? p.reviews[n!]?.passed : checkpointResult(p, cn)?.passed;
  const writingDone = kind === "review" || !!rec.writing?.submitted;

  function finish(s: Parameters<React.ComponentProps<typeof Runner>["onFinish"]>[0]) {
    const sc = firstTryScore(s);
    const topics = topicScores(Object.values(s.scored), questions);
    const r = { ...rec, attempts: [...Object.values(s.scored), ...s.log], done: { pct: sc.pct, right: sc.right, total: sc.total, at: Date.now(), topics } };
    setRec(r);
    saveResult(r);
  }
  function saveResult(r: ReviewRecord) {
    if (!r.done) return;
    const wOk = kind === "review" || !!r.writing?.submitted;
    const res = { passed: passesMark(r.done.right, r.done.total) && wOk, score: r.done.right, total: r.done.total, tries: r.round, at: Date.now(), detail: { topics: r.done.topics, weak: weakTopics(r.attempts, questions).map(t => t.topic), writing: r.writing?.submitted } };
    setP(kind === "review" ? withReview(p, n!, res) : withCheckpoint(p, res, cn));
  }

  const header = <div className="pr-top"><div><Link className="back-link" href={`/${lv}`}>← {LEVEL_CODE[lv]} units</Link><h1>{title}</h1>
    <p>{kind === "review" ? `Words and grammar from units ${span}. 20 questions, ${REVIEW_PASS}% on the first try to pass.` : `Everything from units ${span}: ${questions.length} questions and a short writing. ${REVIEW_PASS}% on the first try to pass.`}</p>
    <p className="uzt" lang="uz">{kind === "review" ? "Takrorlash testi." : `${span}-unitlar boʻyicha yakuniy tekshiruv.`}</p></div>
    {rec.round > 1 && <span className="tag">Attempt {rec.round}</span>}</div>;

  if (lock) return <>{header}<LockBox lock={lock} /></>;

  if (weak) return <>{header}
    <Runner key={weak.seed} exercises={weakRound(weak.topics, weak.seed, lv)} saved={[]} onSave={() => {}} label="My weak topics" onFinish={() => setWeak(null)} />
    <div className="qbtns"><button className="btn ghost" type="button" onClick={() => setWeak(null)}>Stop practising</button></div></>;

  if (rec.done) {
    const d = rec.done, wk = weakTopics(rec.attempts, questions), passedMark = passesMark(d.right, d.total), passed = passedMark && writingDone;
    return <>{header}
      <div className="results">
        <div className="res-hero"><div className="girih" /><div className="res-star star">{d.pct}%</div>
          <div><h2>{passed ? "Passed!" : passedMark ? "Now the short writing" : "Not passed yet"}</h2>
            <p>{d.right} of {d.total} right on the first try. You need {REVIEW_PASS}%.<br /><span lang="uz">{passed ? "Oʻtdingiz! Keyingi qism ochildi." : `Oʻtish uchun ${REVIEW_PASS}% kerak.`}</span></p></div></div>
        <div className="panel"><h3 style={{ marginBottom: 12 }}>Results by topic · Mavzular boʻyicha</h3><Topics topics={d.topics} />
          {wk.length > 0 && <p className="muted" style={{ marginBottom: 0 }}>Weak topics (under 80%): {wk.map(t => t.topic).join(", ")}</p>}</div>
        {kind === "checkpoint" && passedMark && <CheckpointWriting units={units} lv={lv} rec={rec} save={w => { const r = { ...rec, writing: w }; setRec(r); saveResult(r); }} />}
        <div className="qbtns">
          {wk.length > 0 && <button className="btn" type="button" onClick={() => setWeak({ seed: Date.now() % 100000, topics: wk.map(t => t.topic) })}>Practise my weak topics</button>}
          {!passedBefore && !passedMark && <button className="btn saffron" type="button" onClick={() => setRec({ round: rec.round + 1, attempts: [] })}>Take a new test (new questions)</button>}
          <Link className="btn ghost" href={`/${lv}`} data-main-action>Back to {LEVEL_CODE[lv]}</Link>
        </div>
      </div></>;
  }

  return <>{header}
    <Runner key={`${key}-${rec.round}`} exercises={exercises} saved={rec.attempts} onSave={a => setRec({ ...rec, attempts: a })} onFinish={finish} /></>;
}
