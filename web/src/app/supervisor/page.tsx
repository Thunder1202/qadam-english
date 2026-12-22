"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Shell } from "@/components/Shell";
import { Replay } from "@/components/supervisor/Replay";
import { MyCode } from "@/components/MyCode";
import { DEMO, LIVE } from "@/lib/config";
import { STUDENTS_KEY, type StudentInfo } from "@/lib/live";
import { ManageStudents, PendingSignIns, Tutors } from "@/components/supervisor/LiveAdmin";
import { DEMO_USERS } from "@/data/demo";
import { seedDemoStudents } from "@/data/supervisor";
import { UNITS, LEVEL_LESSONS, openUnits } from "@/data/content";
import { lk, LEVEL_CODE, LEVEL_IDS, START_KEY, type LevelId } from "@/lib/level";
import { VERBS } from "@/data/verbs";
import { store } from "@/lib/store";
import { useCourse, useStoreTick, useUser } from "@/lib/hooks";
import { emptyProgress, unitDone, STEPS, STEP_NAME, type Progress, type StepId, type StepResult, REVIEW_AFTER, CHECKPOINT_AFTER, checkpointName, checkpointResult } from "@/lib/progress";
import { emptyListen, emptyWords, emptyWriting, type ListenRecord, type WordsRecord, type WritingRecord } from "@/lib/steps";
import { typingReport } from "@/lib/typing";
import { usedUnitWords } from "@/lib/writing";
import { emptyRead, type ReadRecord } from "@/lib/reading";
import type { Attempt } from "@/lib/types";
import type { ReviewRecord } from "@/components/review/ReviewFlow";

const STUDENTS = DEMO_USERS.filter(u => u.role === "student");
const fmt = (t?: number) => (t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "–");

/** Everything the Supervisor sees about one student, read from the store. */
function readStudent(code: string, lv: LevelId) {
  const g = <T,>(k: string, fb: T) => store.get<T>(`${code}:${lk(lv, k)}`, fb);
  const units = Array.from({ length: openUnits(lv) }, (_, i) => {
    const n = i + 1;
    return { n, grammar: g<Attempt[]>(`grammar-u${n}`, []), words: g<WordsRecord>(`words-u${n}`, emptyWords()), listen: g<ListenRecord & { outside?: boolean }>(`listen-u${n}`, emptyListen()), read: g<ReadRecord>(`read-u${n}`, emptyRead()), writing: g<WritingRecord>(`writing-u${n}`, emptyWriting()) };
  });
  return {
    lv, progress: g<Progress>("progress", emptyProgress()), units,
    reviews: REVIEW_AFTER.map((_, i) => g<ReviewRecord | null>(`review-${i + 1}`, null)),
    checkpoints: CHECKPOINT_AFTER.map((_, i) => g<ReviewRecord | null>(i === 0 ? "checkpoint" : `checkpoint-${i + 1}`, null)),
    verbs: store.get<string[]>(`${code}:verbs-learned`, []),
  };
}
type Student = ReturnType<typeof readStudent>;
type Sel = { n: number; step: StepId } | null;

function grammarCounts(a: Attempt[]) {
  const s = a.filter(x => !x.practiceOnly && x.result !== "pending");
  return { first: s.filter(x => x.result === "first").length, second: s.filter(x => x.result === "second").length, shown: s.filter(x => x.result === "shown").length, done: s.length };
}

const readMinutes = (r: ReadRecord) => { const ms = r.rounds.reduce((a, x) => a + (x.ms ?? 0), 0); return ms ? `${Math.max(1, Math.round(ms / 60000))} min` : ""; };

function Cell({ s, n, step, sel, onSel }: { s: Student; n: number; step: StepId; sel: Sel; onSel: (x: Sel) => void }) {
  const r: StepResult | undefined = s.progress.units[n]?.[step];
  const u = s.units[n - 1];
  let main = "–", sub = "", tag = "", warn = false;
  if (step === "grammar" && u.grammar.length) {
    const c = grammarCounts(u.grammar), total = LEVEL_LESSONS[s.lv][n - 1].exercises.reduce((a, e) => a + e.questions.length, 0);
    main = c.done ? `${Math.round((c.first / c.done) * 100)}% 1st try` : "started";
    sub = `${c.done}/${total} · ${c.second} on 2nd · ${c.shown} shown`;
  } else if (step === "words" && u.words.rounds.length) {
    const best = Math.max(...u.words.rounds.map(x => x.score));
    main = `${best}/10`; if (u.words.rounds.length > 1) tag = `try ${u.words.rounds.length}`;
    const ok = u.words.sentences.filter(x => x.status === "ok").length, pend = u.words.sentences.filter(x => x.status === "pending").length;
    sub = `sentences: ${ok} ✅ ${pend} ⏳`;
  } else if (step === "read" && u.read.rounds.length) {
    const last = u.read.rounds[u.read.rounds.length - 1];
    main = `${last.score}/${last.total}`;
    if (u.read.rounds.length > 1) tag = `try ${u.read.rounds.length}`;
    sub = readMinutes(u.read);
  } else if (step === "listen" && (u.listen.rounds.length || u.listen.pct)) {
    const last = u.listen.rounds[u.listen.rounds.length - 1];
    main = last ? `${last.score}/${last.total}` : "listening";
    if (u.listen.rounds.length > 1) tag = `try ${u.listen.rounds.length}`;
    sub = u.listen.outside ? "on BBC (not tracked)" : `🎧 ${Math.round(u.listen.pct)}% · played ${u.listen.plays}×`;
    warn = !!u.listen.outside;
  } else if (step === "writing" && (u.writing.submitted || u.writing.text)) {
    const w = u.writing;
    main = w.submitted ? `${w.submitted.words} words` : "draft";
    sub = w.stats ? `${Math.max(1, Math.round(w.stats.ms / 60000))} min · ${w.stats.sittings || 1} sitting${(w.stats.sittings || 1) > 1 ? "s" : ""}` : "";
    warn = !!w.submitted?.flags.length;
    if (w.verdict === "ok") sub += " · ✅"; else if (w.verdict === "redo") sub += " · write again";
  }
  const on = sel?.n === n && sel.step === step;
  return (
    <button type="button" className={`ucell ${r?.passed ? "pass" : ""} ${on ? "on" : ""}`} aria-label={`Unit ${n} ${STEP_NAME[step]}`} aria-pressed={on} onClick={() => onSel(on ? null : { n, step })}>
      <b>{r?.passed ? "✓ " : ""}{main}</b>{tag && <span className="tg">{tag}</span>}{warn && <span aria-label="needs checking"> ⚠️</span>}
      {sub && <small>{sub}</small>}
    </button>
  );
}

function Detail({ s, code, sel }: { s: Student; code: string; sel: NonNullable<Sel> }) {
  const u = s.units[sel.n - 1];
  const unit = UNITS[s.lv][sel.n - 1];
  const set = (k: string, v: unknown) => store.set(`${code}:${lk(s.lv, k)}`, v);
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<Record<number, string>>({});

  if (sel.step === "grammar") {
    const lesson = LEVEL_LESSONS[s.lv][sel.n - 1];
    const all = lesson.exercises.flatMap(e => e.questions);
    const c = grammarCounts(u.grammar);
    const help = u.grammar.filter(a => !a.practiceOnly && a.result !== "first" && a.result !== "pending");
    const practice = u.grammar.filter(a => a.practiceOnly).length;
    return <div className="panel">
      <h3>{LEVEL_CODE[s.lv]} Unit {sel.n} · Grammar: {lesson.title[0]}</h3>
      <div className="stat-list" style={{ margin: "12px 0" }}>
        <div><span className="muted">Right on the 1st try (counts)</span><b>{c.first}/{c.done || all.length}</b></div>
        <div><span className="muted">Right on the 2nd try</span><b>{c.second}</b></div>
        <div><span className="muted">Answer shown</span><b>{c.shown}</b></div>
        <div><span className="muted">Practice-only answers after that</span><b>{practice}</b></div>
      </div>
      {help.length > 0 && <><h4>Questions that needed help: what was typed</h4>
        <div className="hardlist">{help.map(a => { const q = all.find(x => x.id === a.qid); return q ? <div key={a.qid}>{q.prompt.replace(/\*/g, "")} <br /><span className="muted">typed: {a.tries.map(t => `“${t}”`).join(" → ")} · right: <b>{q.accepted[0]}</b> · {a.result === "second" ? "2nd try" : "shown"}</span></div> : null; })}</div></>}
      {c.done === all.length && !s.progress.units[sel.n]?.grammar?.passed && <div className="qbtns"><button className="btn ghost small" type="button" onClick={() => {
        if (!window.confirm(`Reset Unit ${sel.n} grammar practice for this student? Their answers there will be deleted.`)) return;
        store.remove(`${code}:grammar-u${sel.n}`);
        const p = s.progress; const unitP = { ...p.units[sel.n] }; delete unitP.grammar;
        set("progress", { ...p, units: { ...p.units, [sel.n]: unitP } });
      }}>Reset this grammar practice (lets the student try again)</button></div>}
    </div>;
  }

  if (sel.step === "words") {
    const w = u.words;
    return <div className="panel">
      <h3>Unit {sel.n} · Words</h3>
      <p>{w.rounds.map((r, i) => `${i + 1}${["st", "nd", "rd"][i] ?? "th"}: ${r.left ? "left before the end" : `${r.score}/10`}`).join(" · ") || "No quiz yet."}{w.rounds.some(r => r.score >= 9) ? " ✅" : ""}</p>
      {w.rounds.length > 0 && <p className="muted">Missed: {Array.from(new Set(w.rounds.flatMap(r => r.missed))).join(", ") || "none"}</p>}
      <h4>Own sentences</h4>
      {!w.sentences.length && <p className="muted">None yet.</p>}
      {w.sentences.map((x, i) => {
        const rep = typingReport(x.stats, x.text.split(/\s+/).length);
        const upd = (status: "ok" | "redo") => {
          set(`words-u${sel.n}`, { ...w, sentences: w.sentences.map((y, k) => k === i ? { ...y, status, note: status === "redo" ? notes[i] : undefined } : y) });
          const cur = s.progress.units[sel.n]?.words;
          if (status === "redo" && cur?.passed) set("progress", { ...s.progress, units: { ...s.progress.units, [sel.n]: { ...s.progress.units[sel.n], words: { ...cur, passed: false } } } });
        };
        return <div className="sent" key={x.word}>
          <div><b>{x.word}</b>: “{x.text}” <span className={`tag ${x.status === "ok" ? "f" : x.status === "redo" ? "a" : "s"}`}>{x.status === "ok" ? "✅ good" : x.status === "redo" ? "❌ write again" : "waiting"}</span></div>
          <small className="muted">{fmt(x.at)} · {rep.line}{rep.flags.length ? ` · ⚠️ ${rep.flags.join("; ")}` : ""}</small>
          {x.status === "pending" && <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" className="btn small" onClick={() => upd("ok")}>✅ Good sentence</button>
            <input className="ans" style={{ fontSize: 14, padding: "6px 10px", flex: 1, minWidth: 160 }} placeholder="Comment (optional)" aria-label={`Comment for ${x.word}`} value={notes[i] ?? ""} onChange={e => setNotes({ ...notes, [i]: e.target.value })} />
            <button type="button" className="btn small ghost" onClick={() => upd("redo")}>❌ Write it again</button>
          </div>}
        </div>;
      })}
    </div>;
  }

  if (sel.step === "read") {
    return <div className="panel">
      <h3>Unit {sel.n} · Reading</h3>
      <div className="stat-list" style={{ margin: "12px 0" }}>
        <div><span className="muted">Question rounds</span><b>{u.read.rounds.map(r => `${r.score}/${r.total}`).join(" · ") || "–"}</b></div>
        <div><span className="muted">Time on the text and questions</span><b>{readMinutes(u.read) || "–"}</b></div>
      </div>
      <p className="muted" style={{ fontSize: 14 }}>All answers must be right. A very short time with many rounds can mean guessing.</p>
    </div>;
  }

  if (sel.step === "listen") {
    const l = u.listen;
    return <div className="panel">
      <h3>Unit {sel.n} · Listening: “{unit.listen?.title}”</h3>
      <div className="stat-list" style={{ margin: "12px 0" }}>
        <div><span className="muted">Really listened in the site</span><b>{l.outside ? "–" : `${Math.round(l.pct)}%`}</b></div>
        <div><span className="muted">Times played</span><b>{l.plays}</b></div>
        <div><span className="muted">Audio length</span><b>{l.duration ? `${Math.round(l.duration / 60)} min` : "–"}</b></div>
        <div><span className="muted">Question rounds</span><b>{l.rounds.map(r => `${r.score}/${r.total}`).join(" · ") || "–"}</b></div>
      </div>
      {l.outside && <p className="err">⚠️ The student ticked “I listened on BBC”. This canʼt be tracked.</p>}
      <p className="muted" style={{ fontSize: 14 }}>Skipping ahead in the audio doesnʼt count as listened.</p>
    </div>;
  }

  const w = u.writing;
  const rep = typingReport(w.stats, w.submitted?.words ?? 0);
  const used = usedUnitWords(w.text, unit.words ?? []);
  const mins = w.stats ? w.stats.ms / 60000 : 0;
  return <div className="panel">
    <h3>Unit {sel.n} · Writing</h3>
    {!w.text ? <p className="muted">Nothing written yet.</p> : <>
      <p className="muted">{w.submitted ? `Sent ${fmt(w.submitted.at)} · ${w.submitted.words} words · ${used.length} unit words` : "Draft, not sent yet"}</p>
      <div className="stat-list" style={{ margin: "12px 0" }}>
        <div><span className="muted">Active typing time</span><b>{Math.round(mins)} min</b></div>
        <div><span className="muted">Sittings</span><b>{w.stats?.sittings ?? "–"}</b></div>
        <div><span className="muted">Keys · corrections</span><b>{w.stats?.keys ?? 0} · {w.stats?.dels ?? 0}</b></div>
        <div><span className="muted">Paste blocked · left the page</span><b>{w.stats?.pastes ?? 0} · {w.stats?.leaves ?? 0}</b></div>
        <div><span className="muted">Speed</span><b>{mins > 0.5 && w.submitted ? `${Math.round(w.submitted.words / mins)} wpm` : "–"}</b></div>
      </div>
      <p className={rep.ok ? "" : "err"} style={{ fontWeight: 700 }}>{rep.ok ? "✅ Looks like their own typing" : `⚠️ Please check: ${rep.flags.join("; ")}`}</p>
      <div className="aside-card"><h4>The text</h4><p style={{ whiteSpace: "pre-wrap", lineHeight: 1.65, margin: 0 }}>{w.text.split(/(\s+)/).map((t, i) => used.some(x => t.toLowerCase().replace(/[^a-z]/g, "").startsWith(x.split(" ")[0].slice(0, 5))) ? <span key={i} className="hlw">{t}</span> : t)}</p></div>
      {w.stats && <Replay events={w.stats.events} />}
      {w.submitted && <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <button type="button" className="btn small" onClick={() => set(`writing-u${sel.n}`, { ...w, verdict: "ok", note: undefined })}>✅ Good, accepted</button>
        <input className="ans" style={{ fontSize: 14, padding: "6px 10px", flex: 1, minWidth: 160 }} placeholder="Comment for the student" aria-label="Comment for the writing" value={note} onChange={e => setNote(e.target.value)} />
        <button type="button" className="btn small ghost" onClick={() => {
          set(`writing-u${sel.n}`, { ...w, verdict: "redo", note });
          const p = s.progress, cur = p.units[sel.n]?.writing;
          if (cur) set("progress", { ...p, units: { ...p.units, [sel.n]: { ...p.units[sel.n], writing: { ...cur, passed: false } } } });
        }}>❌ Write it again</button>
        {w.verdict && <span className="tag">{w.verdict === "ok" ? "accepted" : "sent back"}</span>}
      </div>}
    </>}
  </div>;
}

function needsChecking(s: Student, checked: string[]) {
  const items: { id: string; text: string; sel?: Sel; kind: "w" | "s" | "l" }[] = [];
  const pre = s.lv === "b1" ? "" : `${s.lv}-`; // B1 keeps the ids saved before B2 existed
  for (const u of s.units) {
    if (u.writing.submitted && !u.writing.verdict) items.push({ kind: "w", id: `${pre}w-${u.n}-${u.writing.submitted.at}`, sel: { n: u.n, step: "writing" }, text: `Unit ${u.n} Writing: ${u.writing.submitted.flags.length ? "⚠️ " + u.writing.submitted.flags.join("; ") : "new text to read"}` });
    const pend = u.words.sentences.filter(x => x.status === "pending").length;
    if (pend) items.push({ kind: "s", id: `${pre}s-${u.n}`, sel: { n: u.n, step: "words" }, text: `Unit ${u.n} Words: ${pend} own sentence${pend > 1 ? "s" : ""} to check` });
    if (u.listen.outside) items.push({ kind: "l", id: `${pre}l-${u.n}`, sel: { n: u.n, step: "listen" }, text: `Unit ${u.n} Listening: listened on BBC (not tracked)` });
  }
  return items.filter(i => !checked.includes(i.id));
}

type Placement = { at: number; parts: number[]; suggest: LevelId };

/** The Supervisor picks where a student starts; the level test (if taken) suggests one. A level with no units yet can't be picked. */
function StartLevel({ code, start }: { code: string; start: LevelId }) {
  const test = store.get<Placement | null>(`${code}:placement`, null);
  return (
    <div className="panel" style={{ marginBottom: 14, display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
      <label htmlFor={`start-${code}`} style={{ fontWeight: 600 }}>Starting level · Boshlangʻich daraja</label>
      <select id={`start-${code}`} value={start} onChange={e => store.set(`${code}:${START_KEY}`, e.target.value)}>
        {LEVEL_IDS.map(id => <option key={id} value={id} disabled={openUnits(id) === 0}>{LEVEL_CODE[id]}{openUnits(id) === 0 ? " (not ready yet)" : ""}</option>)}
      </select>
      {test && <small className="muted">Level test: suggests {LEVEL_CODE[test.suggest]} ({test.parts.map((n, i) => `${LEVEL_CODE[LEVEL_IDS[i]]} ${n}/8`).join(", ")})</small>}
    </div>
  );
}

function StudentView({ code }: { code: string }) {
  useStoreTick();
  const me = useUser();
  const [pick, setPick] = useState<LevelId | null>(null);
  const course = useCourse(code);
  const lv = pick ?? course.current;
  const s = readStudent(code, lv);
  const [sel, setSel] = useState<Sel>(null);
  const checkedKey = `${me?.code}:checked-${code}`;
  const checked = store.get<string[]>(checkedKey, []);
  const items = needsChecking(s, checked);
  const done = s.units.filter(u => unitDone(s.progress, u.n)).length;
  const gs = s.units.map(u => grammarCounts(u.grammar)).filter(c => c.done);
  const times = [...Object.values(s.progress.units).flatMap(u => Object.values(u).map(r => r?.at ?? 0)), ...Object.values(s.progress.reviews).map(r => r.at)];
  const last = times.length ? Math.max(...times) : 0;

  return <>
    <StartLevel code={code} start={course.start} />
    <div className="kids" role="tablist" aria-label="Level" style={{ marginBottom: 14 }}>{LEVEL_IDS.map(id => <button key={id} type="button" role="tab" aria-selected={id === lv} className={id === lv ? "on" : ""} onClick={() => { setPick(id); setSel(null); }}>{LEVEL_CODE[id]}</button>)}</div>
    <div className="u-grid">
      <div className="panel"><div className="kpi">{done}/18</div><small>{LEVEL_CODE[lv]} units finished</small></div>
      <div className="panel"><div className="kpi">{gs.length ? Math.round(gs.reduce((a, c) => a + c.first / c.done, 0) / gs.length * 100) + "%" : "–"}</div><small>grammar, right on the 1st try</small></div>
      <div className="panel"><div className="kpi">{s.verbs.length}/{VERBS.length}</div><small>irregular verbs learned</small></div>
      <div className="panel"><div className="kpi" style={{ fontSize: 22 }}>{fmt(last)}</div><small>last activity</small></div>
    </div>

    <div className="u-cols">
      <div>
        <div className="panel" style={{ marginBottom: 18 }}>
          <h3 style={{ marginBottom: 10 }}>Needs checking · Tekshirish kerak</h3>
          {!items.length ? <p className="muted" style={{ margin: 0 }}>Nothing to check. 🎉</p> : <ul className="needs">{items.map(i => <li key={i.id}>
            <span>{i.text}</span>
            {i.sel && <button type="button" className="btn small ghost" onClick={() => setSel(i.sel!)}>Open</button>}
            {i.kind !== "s" && <button type="button" className="btn small" onClick={() => {
              if (i.kind === "w" && i.sel) { const n = i.sel.n; store.set(`${code}:${lk(lv, `writing-u${n}`)}`, { ...s.units[n - 1].writing, verdict: "ok" }); }
              store.set(checkedKey, [...checked, i.id]);
            }}>Checked, OK</button>}
          </li>)}</ul>}
        </div>

        <div className="panel tbl-wrap" style={{ padding: 10, margin: 0 }}>
          {!s.units.length && <p className="muted" style={{ margin: 8 }}>No {LEVEL_CODE[lv]} units are open yet.</p>}
          <table className="utable">
            <thead><tr><th>Unit</th>{STEPS.map(st => <th key={st}>{STEP_NAME[st]}</th>)}</tr></thead>
            <tbody>
              {s.units.map(u => u.n).flatMap(n => {
                const rows = [<tr key={n}><td><b>{n}</b> <small className="muted">{UNITS[lv][n - 1].title}</small></td>{STEPS.map(st => <td key={st}><Cell s={s} n={n} step={st} sel={sel} onSel={setSel} /></td>)}</tr>];
                if (REVIEW_AFTER.includes(n)) {
                  const k = REVIEW_AFTER.indexOf(n) + 1, r = s.progress.reviews[k], rec = s.reviews[k - 1];
                  rows.push(<tr key={`r${k}`}><td><b>Review {k}</b></td><td colSpan={STEPS.length}>{r ? `${r.passed ? "✓ passed" : "not passed"} · ${Math.round((r.score / r.total) * 100)}% on the 1st try · attempt ${r.tries}` : rec ? "in progress" : "–"}
                    {rec?.done && <small className="muted"> · {rec.done.topics.map(t => `${t.topic} ${t.pct}%`).join(" · ")}</small>}</td></tr>);
                }
                if (CHECKPOINT_AFTER.includes(n)) {
                  const c = CHECKPOINT_AFTER.indexOf(n) + 1, r = checkpointResult(s.progress, c), rec = s.checkpoints[c - 1];
                  rows.push(<tr key={`c${c}`}><td><b>{checkpointName(c).replace(" checkpoint", "")}</b> <small className="muted">checkpoint</small></td><td colSpan={STEPS.length}>{r ? `${r.passed ? "✓ passed" : "not passed"} · ${Math.round((r.score / r.total) * 100)}%` : rec ? "in progress" : "–"}
                    {rec?.done && <small className="muted"> · weak: {rec.done.topics.filter(t => t.pct < 80).map(t => `${t.topic} ${t.pct}%`).join(", ") || "none"}</small>}</td></tr>);
                }
                return rows;
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div>{sel ? <Detail key={`${lv}-${sel.n}-${sel.step}`} s={s} code={code} sel={sel} /> : <div className="panel"><p className="muted" style={{ margin: 0 }}>Tap any cell to see how the score was made: every try, the time, and the typing checks.</p></div>}</div>
    </div>
  </>;
}

function Supervisor() {
  useStoreTick();
  const live = LIVE ? store.get<StudentInfo[]>(STUDENTS_KEY, []) : null;
  const students = live ? live.map(s => ({ code: `P${s.id}`, name: s.name, id: s.id })) : STUDENTS.map(s => ({ ...s, id: 0 }));
  const [code, setCode] = useState<string | null>(null);
  const cur = students.find(s => s.code === code) ?? students[0];
  useEffect(() => { if (DEMO) seedDemoStudents(); }, []);
  return <>
    {live && <PendingSignIns students={live} />}
    <div className="uncle-top">
      <div><h1>Students · Oʻquvchilar</h1><p className="muted" style={{ margin: "4px 0 0" }}>See how every score was made. {DEMO && "Demo: Malika and Javohir have sample results; Aziz shows what was done in this browser."}</p></div>
      <div className="kids" role="tablist" aria-label="Students">{students.map(u => <button key={u.code} type="button" role="tab" aria-selected={u.code === cur?.code} className={u.code === cur?.code ? "on" : ""} onClick={() => setCode(u.code)}><span className="avatar">{u.name[0]}</span>{u.name}</button>)}</div>
    </div>
    {cur ? <StudentView key={cur.code} code={cur.code} />
      : <div className="panel"><p className="muted" style={{ margin: 0 }}>No students yet. Add one below, then send them their code. · Hali oʻquvchi yoʻq.</p></div>}
    {live && <Tutors selected={live.find(s => s.id === cur?.id)} />}
    {live && <ManageStudents selected={cur ? { id: cur.id, name: cur.name } : undefined} />}
    <MyCode />
    <p className="muted" style={{ fontSize: 13.5, marginTop: 24 }}>Student pages: <Link href="/b1">B1 lessons</Link> · <Link href="/b2">B2 lessons</Link> · <Link href="/verbs">Irregular verbs</Link></p>
  </>;
}

export default function Page() { return <Shell role="supervisor"><Supervisor /></Shell>; }
