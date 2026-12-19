"use client";
import { lk } from "@/lib/level";
import Link from "next/link";
import { use, useEffect, useRef, useState } from "react";
import { Shell } from "@/components/Shell";
import { UnitGate } from "@/components/units/UnitGate";
import { TypedBox } from "@/components/TypedBox";
import { WRITING_TYPES } from "@/data/b1";
import { A1_WRITING_TYPES } from "@/data/a1";
import { UNITS, minWords, unitWordsNeeded } from "@/data/content";
import { useProgress, useUserValue, useLevel } from "@/lib/hooks";
import { withStep } from "@/lib/progress";
import { emptyWriting, type WritingRecord } from "@/lib/steps";
import { finalSnapshot, typingReport } from "@/lib/typing";
import { writingReady } from "@/lib/writing";

const CHECKS: [string, string][] = [
  ["I answered every point in the task.", "Topshiriqdagi har bir savolga javob berdim."],
  ["I used paragraphs.", "Matnni xatboshilarga ajratdim."],
  ["I used linking words (and, but, because, however…).", "Bogʻlovchi soʻzlardan foydalandim."],
  ["I checked capital letters and full stops.", "Bosh harflar va nuqtalarni tekshirdim."],
  ["I read my text again from start to end.", "Matnimni boshidan oxirigacha qayta oʻqidim."],
];

function Writing({ n }: { n: number }) {
  const lv = useLevel();
  const u = UNITS[lv][n - 1], w = u.writing!, T = WRITING_TYPES[w.type] ?? A1_WRITING_TYPES[w.type];
  const [rec, setRec, ready] = useUserValue<WritingRecord>(lk(lv, `writing-u${n}`), emptyWriting());
  const [p, setP] = useProgress(lv);
  const [text, setText] = useState<string | null>(null);
  const [uz, setUz] = useState(false);
  const [tried, setTried] = useState(false);
  const [ticks, setTicks] = useState<number[]>([]);
  const [stats, setStats] = useState<WritingRecord["stats"]>(null);
  const saveT = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => { if (ready && text == null) { setText(rec.text); setStats(rec.stats); } }, [ready, rec, text]);
  if (!ready || text == null) return <div aria-busy="true" />;

  const r = writingReady(text, u.words ?? [], minWords(lv, n), unitWordsNeeded(lv));
  const sent = !!rec.submitted && rec.verdict !== "redo";
  const s = stats;

  function change(t: string, st: NonNullable<WritingRecord["stats"]>) {
    setText(t); setStats(st);
    clearTimeout(saveT.current);
    saveT.current = setTimeout(() => setRec({ ...rec, text: t, stats: st }), 400);
  }
  function submit() {
    setTried(true);
    if (!r.ready || text == null) return;
    clearTimeout(saveT.current); // a pending autosave would overwrite the sent record
    const st = finalSnapshot(stats ?? { ms: 0, keys: 0, dels: 0, big: 0, maxBig: 0, pastes: 0, leaves: 0, sittings: 0, events: [] }, text, Date.now());
    const rep = typingReport(st, r.n);
    setRec({ text, stats: st, submitted: { at: Date.now(), words: r.n, flags: rep.flags, line: rep.line } });
    const old = p.units[n]?.writing;
    setP(withStep(p, n, "writing", { passed: true, score: r.n, total: minWords(lv, n), tries: (old?.tries ?? 0) + 1, at: Date.now(), minutes: Math.round(st.ms / 60000), sittings: st.sittings, detail: { flags: rep.flags, unitWords: r.used.length } }));
  }

  return (
    <>
      <Link className="back-link" href={`/${lv}/${n}`}>← Unit {n}: {u.title}</Link>
      <div className="pr-top"><div><h1>Writing: {T.name}</h1><p>{T.nameUz} · at least {minWords(lv, n)} words, with {unitWordsNeeded(lv)} words from this unit.</p></div>
        {rec.submitted && <span className={`tag ${rec.verdict === "ok" ? "f" : rec.verdict === "redo" ? "a" : "s"}`}>{rec.verdict === "ok" ? "✓ Checked: good" : rec.verdict === "redo" ? "Write it again" : "Sent · waiting for the Supervisor"}</span>}</div>

      <div className="pr-layout">
        <div>
          <div className="panel" style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}><h3 style={{ margin: 0 }}>Your task · Topshiriq</h3><button type="button" className="uzbtn" aria-expanded={uz} onClick={() => setUz(!uz)}>Oʻzbekcha</button></div>
            <p style={{ fontSize: 17.5, lineHeight: 1.6, margin: "10px 0 0" }}>{w.prompt}</p>
            <div className={`uz ${uz ? "show" : ""}`} lang="uz">{w.promptUz}</div>
          </div>
          {rec.verdict === "redo" && rec.note && <p className="err">Supervisor: {rec.note}</p>}
          {sent ? <div className="panel"><p style={{ whiteSpace: "pre-wrap", fontSize: 17, lineHeight: 1.65, margin: 0 }}>{rec.text}</p>
            <div className="go-practice" style={{ marginTop: 18 }}><div><h3>Writing step done ✓</h3><p>Your Supervisor will read it. · Nazoratchingiz oʻqib chiqadi.</p></div><Link className="btn" href={`/${lv}/${n}`} data-main-action>Back to Unit {n}</Link></div></div>
          : <>
            <TypedBox value={text} stats={s} rows={14} label="Your text" placeholder="Start typing here. Pasting is turned off." onChange={change} />
            <div className="counters" style={{ marginTop: 12 }}>
              <div className={`cnt ${r.need.words ? "x" : "r"}`}>Words <b>{r.n}/{minWords(lv, n)}</b></div>
              <div className={`cnt ${r.need.unitWords ? "x" : "r"}`}>Unit words <b>{Math.min(r.used.length, 99)}/{unitWordsNeeded(lv)}</b></div>
              <div className="cnt">Minutes <b>{Math.round((s?.ms ?? 0) / 60000)}</b></div>
              <div className="cnt">Corrections <b>{s?.dels ?? 0}</b></div>
            </div>
            {r.used.length > 0 && <div className="chips">{r.used.map(x => <span className="chip" key={x}>✓ {x}</span>)}</div>}
            <div className="panel checklist" style={{ marginTop: 14 }}>
              <h4 style={{ margin: "0 0 8px" }}>Before you send · Yuborishdan oldin</h4>
              {CHECKS.map(([en, uzt], i) => <label key={i}><input type="checkbox" checked={ticks.includes(i)} onChange={e => setTicks(e.target.checked ? [...ticks, i] : ticks.filter(x => x !== i))} />
                <span>{en} <small className="uzt" lang="uz">{uzt}</small></span></label>)}
            </div>
            {tried && !r.ready && <p className="err" role="alert">{r.need.words ? `Write ${r.need.words} more words first · Yana ${r.need.words} ta soʻz yozing` : `Use ${r.need.unitWords} more words from this unit · Unitdan yana ${r.need.unitWords} ta soʻz ishlating`}</p>}
            <div className="qbtns"><button className="btn" type="button" onClick={submit} data-main-action>Send to my Supervisor · Yuborish</button></div>
            <p className="muted" style={{ fontSize: 14 }}>Your text is saved as you type. Your Supervisor sees your text and how it was typed (time, corrections, pasting).</p>
          </>}
        </div>
        <aside>
          <div className="aside-card"><h4>Plan · Reja</h4><ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: 15 }}>{T.plan.map((x, i) => <li key={x}>{x}<small className="uzt" lang="uz" style={{ display: "block" }}>{T.planUz[i]}</small></li>)}</ol></div>
          <div className="aside-card"><h4>Useful phrases · Foydali iboralar</h4><div className="hardlist">{T.phrases.map((x, i) => <div key={x}>{x}<small className="uzt" lang="uz" style={{ display: "block" }}>{T.phrasesUz[i]}</small></div>)}</div></div>
          <details className="aside-card example">
            <summary><h4 style={{ display: "inline" }}>Example answer · Namuna</h4></summary>
            <p className="muted" style={{ fontSize: 14 }}>A good {T.name.toLowerCase()} on another topic. See how it follows the plan, then write your own. · Boshqa mavzudagi namuna. Rejaga qanday amal qilganiga qarang, keyin oʻzingiznikini yozing.</p>
            <p style={{ fontWeight: 700, fontSize: 14.5 }}>Task: {T.example.task}</p>
            <p style={{ whiteSpace: "pre-wrap", fontSize: 15, lineHeight: 1.6, margin: 0 }}>{T.example.text}</p>
          </details>
          <div className="aside-card"><h4>Words from this unit</h4><div className="chips" style={{ margin: 0 }}>{(u.words ?? []).map(x => <span key={x.en} className="chip" style={{ fontSize: 14, padding: "6px 10px", opacity: r.used.includes(x.en) ? 0.45 : 1 }}>{x.en}</span>)}</div></div>
        </aside>
      </div>
    </>
  );
}

export default function Page({ params }: { params: Promise<{ unit: string }> }) {
  const lv = useLevel();
  const n = Number(use(params).unit);
  return <Shell><UnitGate unit={n}>{UNITS[lv][n - 1]?.writing ? <Writing n={n} /> : <p>No writing yet.</p>}</UnitGate></Shell>;
}
