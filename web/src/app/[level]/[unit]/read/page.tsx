"use client";
import Link from "next/link";
import { use, useEffect, useMemo, useRef, useState } from "react";
import { Say } from "@/components/Say";
import { Shell } from "@/components/Shell";
import { UnitGate } from "@/components/units/UnitGate";
import { UNITS } from "@/data/content";
import { loadReadings, type Reading } from "@/data/reading";
import { useLevel, useProgress, useUserValue } from "@/lib/hooks";
import { lk } from "@/lib/level";
import { withStep } from "@/lib/progress";
import { emptyRead, optionOrder, paragraphs, proofParagraph, withHelp, type ReadRecord } from "@/lib/reading";

/** **bold** and *italic* inside a text. */
const styled = (s: string) => s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((x, i) => x.startsWith("**") ? <b key={i}>{x.slice(2, -2)}</b> : x.length > 2 && x.startsWith("*") ? <i key={i}>{x.slice(1, -1)}</i> : x);

function Read({ n, r }: { n: number; r: Reading }) {
  const lv = useLevel();
  const u = UNITS[lv][n - 1];
  const [rec, setRec, ready] = useUserValue<ReadRecord>(lk(lv, `read-u${n}`), emptyRead());
  const [p, setP] = useProgress(lv);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const [shown, setShown] = useState<string[]>([]); // help words the student opened
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const paras = useMemo(() => paragraphs(r), [r]);
  const pieces = useMemo(() => withHelp(paras, r.words), [paras, r]);
  const order = useMemo(() => r.questions.map((q, i) => optionOrder(q, n * 10 + i)), [r, n]);
  const total = r.questions.length;
  const isRight = (i: number) => answers[i] === r.questions[i].options[0];
  const score = r.questions.filter((_, i) => isRight(i)).length;
  const passedBefore = rec.rounds.some(x => x.score === x.total);
  const won = checked && score === total;

  function check() {
    const now = Date.now();
    const next = { rounds: [...rec.rounds, { score, total, at: now, ms: started.current ? now - started.current : undefined }] };
    started.current = now;
    setChecked(true);
    setRec(next);
    setP(withStep(p, n, "read", { passed: score === total, score, total, tries: next.rounds.length, at: now }));
  }

  if (!ready) return <div aria-busy="true" />;
  // From the second round on, the student is sent back to the right paragraph (never told the answer).
  const again = checked && !won && rec.rounds.length > 1
    ? r.questions.map((q, i) => ({ i, para: proofParagraph(r, q) })).filter(x => !isRight(x.i)) : [];
  return (
    <>
      <Link className="back-link" href={`/${lv}/${n}`}>← Unit {n}: {u.title}</Link>
      <div className="pr-top"><div><h1>Reading · Oʻqish</h1><p>Read the text once for the main idea. Then read the questions and look for the answers in the text. All answers must be right.</p>
        <p className="uzt" lang="uz">Avval asosiy fikrni tushunish uchun oʻqing. Keyin savollarni oʻqib, javoblarni matndan toping. Hamma javob toʻgʻri boʻlishi kerak.</p></div></div>

      <article className="panel reading" style={{ marginBottom: 18 }}>
        <h2 style={{ fontSize: 26, marginBottom: 4 }}>{r.title}</h2>
        <p className="muted" style={{ margin: "0 0 14px", fontSize: 14.5 }}>Tap an underlined word to see it in Uzbek. · Tagiga chizilgan soʻzni bossangiz, tarjimasi chiqadi.</p>
        {pieces.map((ps, i) => <div className="para" key={i}>
          <span className="pno" aria-label={`Paragraph ${i + 1}`}>{i + 1}</span>
          <p>{ps.map((x, k) => x.uz == null ? <span key={k}>{styled(x.text)}</span>
            : <span key={k}><button type="button" className="w" aria-expanded={shown.includes(x.text)} onClick={() => setShown(s => s.includes(x.text) ? s.filter(y => y !== x.text) : [...s, x.text])}>{x.text}</button>{shown.includes(x.text) && <small className="wuz" lang="uz"> {x.uz}</small>}</span>)}</p>
          <Say text={paras[i].replace(/\*/g, "")} label={`Listen to paragraph ${i + 1}`} />
        </div>)}
      </article>

      <div className="qcard">
        <div className="qmeta"><h3>Questions · Savollar</h3>{passedBefore ? <span className="tag f">✓ Passed</span> : <span className="tag">{rec.rounds.length ? `Round ${rec.rounds.length + (checked ? 0 : 1)}` : "All must be right"}</span>}</div>
        {r.questions.map((q, i) => {
          const at = proofParagraph(r, q);
          return (
          <fieldset key={i} style={{ border: 0, padding: 0, margin: "0 0 20px" }}>
            <legend style={{ fontWeight: 700, fontSize: 17.5, marginBottom: 8 }}>{i + 1}. {q.fixed ? <><span className="muted">{q.fixed.length > 2 ? "True, false or not given?" : "True or false?"}</span> {q.q}</> : q.q}{q.qUz && <span className="uzt" lang="uz" style={{ display: "block", fontWeight: 500, fontSize: 14.5, marginTop: 3 }}>{q.qUz}</span>}</legend>
            <div className="opts" style={{ gridTemplateColumns: q.fixed ? `repeat(${q.fixed.length}, 1fr)` : "1fr" }}>{order[i].map(o =>
              <button type="button" key={o} className={`opt ${won && o === q.options[0] ? "ok" : answers[i] === o ? "pick" : ""}`} style={{ fontSize: q.fixed ? 15.5 : 17, textAlign: q.fixed ? "center" : "left" }} aria-pressed={answers[i] === o} disabled={checked} onClick={() => setAnswers({ ...answers, [i]: o })}>{o}</button>)}</div>
            {won && (q.ev || q.options[0] === "Not given") && <p className="muted" style={{ margin: "8px 0 0", fontSize: 15 }}>{q.ev ? <>In the text{at ? ` (paragraph ${at})` : ""}: <i>“{q.ev}”</i></> : "The text says nothing about this. · Matnda bu haqda aytilmagan."}</p>}
          </fieldset>);
        })}
        {!checked
          ? <button className="btn" type="button" disabled={Object.keys(answers).length < total} onClick={check} data-main-action>Check answers · Tekshirish</button>
          : won
            ? <div className="fb ok" role="status"><h4>{score}/{total}: you understood the text!</h4><p style={{ margin: 0 }}>The Reading step is passed. Look above: every answer now shows its place in the text. · Oʻqish bosqichidan oʻtdingiz. Yuqorida har bir javobning matndagi oʻrni koʻrsatilgan.</p><div className="qbtns"><Link className="btn" href={`/${lv}/${n}`} data-main-action>Back to Unit {n}</Link></div></div>
            : <div className="fb bad" role="status" style={{ background: "var(--surface-2)" }}><h4>{score}/{total} right</h4>
                <p style={{ margin: 0 }}>{again.length ? "Read these places again:" : "Not all are right yet. Read the text again and find the words that prove each answer. · Matnni yana oʻqing va har bir javobning isbotini toping."}</p>
                {again.length > 0 && <ul style={{ margin: "8px 0 0" }}>{again.map(x => <li key={x.i}>Question {x.i + 1}: {x.para ? `paragraph ${x.para} · ${x.para}-xatboshi` : "think about the whole text · butun matn haqida oʻylang"}</li>)}</ul>}
                <div className="qbtns"><button className="btn" type="button" onClick={() => { setChecked(false); if (rec.rounds.length < 2) setAnswers({}); else setAnswers(Object.fromEntries(Object.entries(answers).filter(([i]) => isRight(Number(i))))); }} data-main-action>Try again · Qayta urinish</button></div></div>}
      </div>
    </>
  );
}

function Loader({ n }: { n: number }) {
  const lv = useLevel();
  const [r, setR] = useState<Reading | null | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    loadReadings[lv]().then(all => { if (live) setR(all[n - 1] ?? null); }, () => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [lv, n]);
  if (failed) return <p role="alert">The text did not load. Check your internet and open this page again. · Matn yuklanmadi. Internetni tekshirib, sahifani qayta oching.</p>;
  if (r === undefined) return <div aria-busy="true" />;
  return r ? <Read n={n} r={r} /> : <p>No reading yet.</p>;
}

export default function Page({ params }: { params: Promise<{ unit: string }> }) {
  const n = Number(use(params).unit);
  return <Shell><UnitGate unit={n}><Loader n={n} /></UnitGate></Shell>;
}
