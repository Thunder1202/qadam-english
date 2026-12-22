"use client";
import { lk } from "@/lib/level";
import Link from "next/link";
import { use, useMemo, useRef, useState } from "react";
import { Shell } from "@/components/Shell";
import { UnitGate } from "@/components/units/UnitGate";
import { UNITS } from "@/data/content";
import { useProgress, useUserValue, useLevel } from "@/lib/hooks";
import { addPlayed, listenedPct, listenSource, mergeSegs } from "@/lib/listening";
import { withStep } from "@/lib/progress";
import { emptyListen, type ListenRecord } from "@/lib/steps";

const NEED_PCT = 85;

function Listen({ n }: { n: number }) {
  const lv = useLevel();
  const u = UNITS[lv][n - 1], v = u.listen!, src = listenSource(v.page);
  const [rec, setRec, ready] = useUserValue<ListenRecord & { outside?: boolean }>(lk(lv, `listen-u${n}`), emptyListen());
  const [p, setP] = useProgress(lv);
  const recRef = useRef(rec); recRef.current = rec;
  const last = useRef<number | null>(null);
  const [audioErr, setAudioErr] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const [rate, setRate] = useState(1);
  const [heard, setHeard] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const order = useMemo(() => v.questions.map((q, i) => q.options.map((o, k) => ({ o, k })).sort((a, b) => ((a.o.length * 7 + i) % 5) - ((b.o.length * 7 + i) % 5))), [v]);
  const open = rec.pct >= NEED_PCT || !!rec.outside;
  const score = v.questions.filter((q, i) => answers[i] === q.options[0]).length;
  const passedRound = rec.rounds.some(r => r.score === r.total);

  function onTime(t: number, duration: number) {
    const r = recRef.current;
    const a = addPlayed(r.seg, last.current, t);
    last.current = a.last;
    if (a.seg === r.seg) return;
    const pct = listenedPct(a.seg, duration);
    const seg = mergeSegs(a.seg);
    if (pct - r.pct >= 1 || (pct >= NEED_PCT && r.pct < NEED_PCT) || pct === 100) setRec({ ...r, seg, duration, pct });
    else recRef.current = { ...r, seg, duration, pct: r.pct };
  }

  function check() {
    setChecked(true);
    const r = { ...rec, rounds: [...rec.rounds, { score, total: v.questions.length, at: Date.now() }] };
    setRec(r);
    const ok = score === v.questions.length;
    setP(withStep(p, n, "listen", { passed: ok, score, total: v.questions.length, tries: r.rounds.length, at: Date.now(), detail: { pct: rec.pct, plays: rec.plays, outside: !!rec.outside } }));
  }

  if (!ready) return <div aria-busy="true" />;
  return (
    <>
      <Link className="back-link" href={`/${lv}/${n}`}>← Unit {n}: {u.title}</Link>
      <div className="pr-top"><div><h1>Listening · Tinglash</h1><p>{src.name}: “{v.title}”. {v.video ? `Watch the whole ${src.kind}, then answer.` : `Listen to at least ${NEED_PCT}%, then answer.`} All answers must be right.</p></div></div>
      <div className="panel" style={{ marginBottom: 18 }}>
        {v.video ? <>
          <div style={{ position: "relative", paddingTop: "56.25%", borderRadius: 12, overflow: "hidden", background: "#000" }}>
            <iframe src={v.video} title={v.title} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen loading="lazy"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }} />
          </div>
          <p className="muted" style={{ margin: "12px 0 8px", fontSize: 14.5 }}>Turn on English subtitles if you need them. Watch it all, then tick the box. · Kerak boʻlsa, inglizcha subtitrni yoqing. Oxirigacha koʻring va belgini qoʻying.</p>
          <label style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: 600 }}><input type="checkbox" checked={!!rec.outside} onChange={e => setRec({ ...rec, outside: e.target.checked })} />I watched the whole {src.kind}</label>
        </> : v.mp3 && !audioErr ? <>
          <audio ref={audio} controls preload="metadata" src={v.mp3} style={{ width: "100%" }}
            onPlay={() => setRec({ ...recRef.current, plays: recRef.current.plays + 1 })}
            onSeeking={() => { last.current = null; }}
            onTimeUpdate={e => onTime(e.currentTarget.currentTime, e.currentTarget.duration || 0)}
            onError={() => setAudioErr(true)} />
          {lv === "b1" && <div style={{ margin: "12px 0" }}>
            <p style={{ margin: 0, fontSize: 15 }}><b>Is it fast? That is normal.</b> 1. Learn the words below. 2. Listen once for the main idea. 3. Listen again at 0.75× and read the transcript on the BBC page.</p>
            <p lang="uz" className="uzt" style={{ margin: "4px 0 0", fontSize: 14.5 }}>Tez gapirishyaptimi? Bu normal holat. 1. Pastdagi soʻzlarni oʻrganing. 2. Bir marta asosiy fikrni tushunish uchun tinglang. 3. Keyin 0.75× tezlikda, BBC sahifasidagi matnni oʻqib, yana tinglang.</p>
          </div>}
          <div className="speed" role="group" aria-label="Playback speed">
            <span className="muted">Speed · Tezlik:</span>
            {[0.75, 1, 1.25].map(s => <button key={s} type="button" className={`btn small ${rate === s ? "" : "ghost"}`} aria-pressed={rate === s}
              onClick={() => { setRate(s); if (audio.current) audio.current.playbackRate = s; }}>{s}×</button>)}
          </div>
          <div className="bar" style={{ margin: "14px 0 6px", height: 10 }}><i style={{ width: `${rec.pct}%` }} /></div>
          <p className="muted" style={{ margin: 0, fontSize: 14.5 }} aria-live="polite">Listened: {Math.round(rec.pct)}% · the questions open at {NEED_PCT}%. Skipping ahead doesnʼt count. · Oldinga oʻtkazish hisoblanmaydi.</p>
        </> : <>
          <p style={{ marginTop: 0 }}>The audio didnʼt load here. Listen on the {src.site} page, then tick the box. Your Supervisor will see that you listened outside the site.</p>
          <p lang="uz" className="uzt">Audio yuklanmadi. {src.site} sahifasida tinglang va belgini qoʻying.</p>
          <label style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: 600 }}><input type="checkbox" checked={!!rec.outside} onChange={e => setRec({ ...rec, outside: e.target.checked })} />I listened to the whole {src.kind} on {src.site}</label>
        </>}
        <p style={{ margin: "12px 0 0" }}><a href={v.page} target="_blank" rel="noopener noreferrer">Open the {src.kind} on {src.site} (transcript too) ↗</a></p>
      </div>

      <div className="panel" style={{ marginBottom: 18 }}>
        <h3 style={{ marginBottom: 6 }}>Words from the {src.kind} · Undagi soʻzlar</h3>
        <p className="muted" style={{ margin: 0, fontSize: 14.5 }}>Learn them before you listen. Tap a word when you hear it: {heard.length}/{v.words.length} heard. · Soʻzni eshitganingizda ustiga bosing.</p>
        <div className="chips">{v.words.map(w => { const on = heard.includes(w.en); return <button type="button" className={`chip ${on ? "heard" : ""}`} key={w.en} aria-pressed={on}
          onClick={() => setHeard(on ? heard.filter(x => x !== w.en) : [...heard, w.en])}>{on ? "✓ " : ""}{w.en}<small lang="uz">{w.uz}</small></button>; })}</div>
      </div>

      <div className="qcard">
        <div className="qmeta"><h3>Questions · Savollar</h3>{passedRound ? <span className="tag f">✓ Passed</span> : <span className="tag">{rec.rounds.length ? `Round ${rec.rounds.length + (checked ? 0 : 1)}` : "All must be right"}</span>}</div>
        {!open && v.video ? <p className="muted">Locked: watch the whole {src.kind}, then tick “I watched the whole {src.kind}” above. · Avval oxirigacha koʻring va yuqoridagi belgini qoʻying.</p> : !open ? <p className="muted">Locked: Listen to {NEED_PCT}% first. Youʼre at {Math.round(rec.pct)}%. · Avval {NEED_PCT}% tinglang.</p> : <>
          {v.questions.map((q, i) => (
            <fieldset key={i} style={{ border: 0, padding: 0, margin: "0 0 18px" }}>
              <legend style={{ fontWeight: 700, fontSize: 17.5, marginBottom: 8 }}>{i + 1}. {q.q}{q.qUz && <span className="uzt" lang="uz" style={{ display: "block", fontWeight: 500, fontSize: 14.5, marginTop: 3 }}>{q.qUz}</span>}</legend>
              <div className="opts" style={{ gridTemplateColumns: "1fr" }}>{order[i].map(({ o }) => {
                const st = answers[i] === o ? "pick" : ""; // after Check only the count is shown, never which answers were right
                return <button type="button" key={o} className={`opt ${st}`} style={{ fontSize: 17, textAlign: "left" }} aria-pressed={answers[i] === o} disabled={checked} onClick={() => setAnswers({ ...answers, [i]: o })}>{o}</button>;
              })}</div>
            </fieldset>))}
          {!checked
            ? <button className="btn" type="button" disabled={Object.keys(answers).length < v.questions.length} onClick={check} data-main-action>Check answers · Tekshirish</button>
            : score === v.questions.length
              ? <div className="fb ok" role="status"><h4>{score}/{v.questions.length}: you really listened!</h4><p style={{ margin: 0 }}>The Listening step is passed. · Tinglash bosqichidan oʻtdingiz.</p><div className="qbtns"><Link className="btn" href={`/${lv}/${n}`} data-main-action>Back to Unit {n}</Link></div></div>
              : <div className="fb bad" role="status" style={{ background: "var(--surface-2)" }}><h4>{score}/{v.questions.length} right</h4><p style={{ margin: 0 }}>You need all of them. Listen again to the part you missed, then try again. Wrong answers are not shown, so listen carefully. · Hammasi toʻgʻri boʻlishi kerak.</p>
                  <div className="qbtns"><button className="btn" type="button" onClick={() => { setChecked(false); setAnswers({}); }} data-main-action>Try again</button></div></div>}
        </>}
      </div>
    </>
  );
}

export default function Page({ params }: { params: Promise<{ unit: string }> }) {
  const lv = useLevel();
  const n = Number(use(params).unit);
  return <Shell><UnitGate unit={n}>{UNITS[lv][n - 1]?.listen ? <Listen n={n} /> : <p>No listening yet.</p>}</UnitGate></Shell>;
}
