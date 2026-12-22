"use client";
import { lk } from "@/lib/level";
import Link from "next/link";
import { use, useEffect, useMemo, useState } from "react";
import { Shell } from "@/components/Shell";
import { UnitGate } from "@/components/units/UnitGate";
import { TypedBox } from "@/components/TypedBox";
import { Say } from "@/components/Say";
import { isVerbWord, verbParts } from "@/lib/wordInfo";
import { UNITS } from "@/data/content";
import { IRREGULAR_PAST } from "@/data/verbs";
import { isRight } from "@/lib/check";
import { useProgress, useUserValue, useLevel } from "@/lib/hooks";
import { withStep } from "@/lib/progress";
import { checkSentence, wordForms, MIN_WORDS } from "@/lib/sentence";
import { emptyWords, type WordsRecord } from "@/lib/steps";
import { emptyStats, type TypingStats } from "@/lib/typing";
import { buildWordQuiz, pastAnswers, sentenceTasks, SENTENCES, WORDS_PASS, type WordQ } from "@/lib/wordsQuiz";
import type { Word } from "@/data/content-types";

const REASON: Record<string, [string, string]> = {
  tooShort: [`Write at least ${MIN_WORDS} words.`, `Kamida ${MIN_WORDS} ta soʻz yozing.`],
  missingWord: ["Use the word (any form is fine: goes, went, going…).", "Soʻzni ishlating (istalgan shakli boʻladi)."],
  copied: ["This is the example sentence. Write your own!", "Bu misol gap. Oʻzingizning gapingizni yozing!"],
};

function Quiz({ qs, onDone }: { qs: WordQ[]; onDone: (score: number, missed: string[]) => void }) {
  const [i, setI] = useState(0);
  const [given, setGiven] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [missed, setMissed] = useState<string[]>([]);
  const q = qs[i];
  const isOk = (g: string) => (q.kind === "meaning" ? g === q.word.uz : q.kind === "past" ? isRight(g, pastAnswers(q.word)) : isRight(g, [q.word.en]));
  const ok = given != null && isOk(given);
  function give(g: string) { if (given != null) return; setGiven(g); if (!isOk(g)) setMissed(m => [...m, q.word.en]); }
  function next() {
    if (i === qs.length - 1) { onDone(qs.length - missed.length, missed); return; }
    setI(i + 1); setGiven(null); setText("");
  }
  return (
    <div className="qcard">
      <div className="qmeta"><h3>Word quiz · {i + 1} of {qs.length}</h3><span className="tag">{WORDS_PASS}/10 to pass</span></div>
      <div className="bar" style={{ margin: "10px 0 18px" }}><i style={{ width: `${(i / qs.length) * 100}%` }} /></div>
      {q.kind === "meaning" ? <>
        <p className="instr">What does it mean? <span className="uzt">Maʼnosi nima?</span></p>
        <div className="prompt">{q.word.en}</div>
        <div className="opts" style={{ gridTemplateColumns: "1fr 1fr" }}>{q.options.map(o =>
          <button key={o} type="button" className={`opt ${given != null && o === q.word.uz ? "ok" : given === o ? "bad" : ""}`} disabled={given != null} onClick={() => give(o)} lang="uz" style={{ fontSize: 17 }}>{o}</button>)}
        </div>
      </> : <>
        {q.kind === "past" ? <>
          <p className="instr">Write the past simple (V2). <span className="uzt">Oʻtgan zamon shaklini (V2) yozing.</span></p>
          <div className="prompt">{q.word.en} <small className="uzt" lang="uz" style={{ display: "block", fontSize: 16 }}>{q.word.uz}</small></div>
        </> : <>
          <p className="instr">Write the English word. <span className="uzt">Inglizcha soʻzni yozing.</span></p>
          <div className="prompt" lang="uz">{q.word.uz}</div>
        </>}
        <form onSubmit={e => { e.preventDefault(); if (text.trim()) give(text); }}>
          <input className={`ans ${given != null ? (ok ? "ok" : "bad") : ""}`} aria-label={q.kind === "past" ? "Your answer: the past simple" : "Your answer: the English word"} autoComplete="off" autoCapitalize="off" spellCheck={false} value={text} disabled={given != null} onChange={e => setText(e.target.value)} autoFocus />
          {given == null && <div className="qbtns"><button className="btn" type="submit" disabled={!text.trim()}>Check · Tekshirish</button></div>}
        </form>
      </>}
      {given != null && <div className={`fb ${ok ? "ok" : "bad"}`} role="status" style={ok ? undefined : { background: "var(--surface-2)" }}>
        <h4>{ok ? "Right!" : "Not this time"}</h4>
        {!ok && <div className="line"><span>Right answer</span><span className="right">{q.kind === "meaning" ? q.word.uz : q.kind === "past" ? pastAnswers(q.word).join(" / ") : q.word.en}</span></div>}
        {q.kind === "past" && <div className="line"><span>All forms</span><span>{verbParts(q.word.en).join(" · ")}</span></div>}
        <div className="line"><span>Example</span><span><i>{q.word.ex}</i>{q.word.exUz && <small className="uzt" lang="uz" style={{ display: "block" }}>{q.word.exUz}</small>}</span></div>
      </div>}
      {given != null && <div className="qbtns"><button className="btn" type="button" onClick={next} autoFocus data-main-action>{i === qs.length - 1 ? "See my score" : "Next →"}</button></div>}
    </div>
  );
}

function SentenceTask({ w, rec, save }: { w: Word; rec?: WordsRecord["sentences"][number]; save: (text: string, stats: TypingStats) => void }) {
  const [text, setText] = useState(rec && rec.status === "redo" ? "" : rec?.text ?? "");
  const [stats, setStats] = useState<TypingStats>(emptyStats());
  const [tried, setTried] = useState(false);
  const check = checkSentence(text, { base: w.en, forms: wordForms(w.en, IRREGULAR_PAST) }, [w.ex]);
  const sent = rec && rec.status !== "redo";
  return (
    <div className="panel" style={{ marginBottom: 14 }}>
      <div className="head-row" style={{ margin: 0 }}>
        <div><h3 style={{ fontSize: 24 }}>{w.en}</h3><span className="uzt" lang="uz">{w.uz}</span></div>
        {rec && <span className={`tag ${rec.status === "ok" ? "f" : rec.status === "redo" ? "a" : "s"}`}>{rec.status === "ok" ? "✓ Checked: good" : rec.status === "redo" ? "Write it again" : "Sent · waiting for the Supervisor"}</span>}
      </div>
      <p className="muted" style={{ margin: "8px 0 12px", fontSize: 15 }}>{w.ex && <>Example: <i>{w.ex}</i></>}{w.exUz && <span className="uzt" lang="uz" style={{ display: "block" }}>{w.exUz}</span>}</p>
      {rec?.status === "redo" && rec.note && <p className="err">Supervisor: {rec.note}</p>}
      {sent ? <p style={{ fontSize: 18, margin: 0 }}>“{rec!.text}”</p> : <>
        <TypedBox value={text} stats={stats} label={`Your own sentence with ${w.en}`} placeholder={`Your own sentence with “${w.en}”`} onChange={(t, s) => { setText(t); setStats(s); }} />
        {tried && !check.ok && <ul className="err" style={{ paddingLeft: 18 }}>{check.reasons.map(r => <li key={r}>{REASON[r][0]} <span lang="uz">{REASON[r][1]}</span></li>)}</ul>}
        <div className="qbtns"><button type="button" className="btn" onClick={() => { setTried(true); if (check.ok) save(text, stats); }}>Send · Yuborish</button></div>
      </>}
    </div>
  );
}

function Words({ n }: { n: number }) {
  const lv = useLevel();
  const u = UNITS[lv][n - 1];
  const words = u.words!;
  const [rec, setRec, ready] = useUserValue<WordsRecord>(lk(lv, `words-u${n}`), emptyWords());
  const [p, setP] = useProgress(lv);
  const best = Math.max(0, ...rec.rounds.map(r => r.score));
  const passedQuiz = best >= WORDS_PASS;
  const [stage, setStage] = useState<"cards" | "quiz" | "score" | null>(null);
  useEffect(() => { if (ready && stage == null) setStage(passedQuiz ? null : "cards"); }, [ready, passedQuiz, stage]);
  const qs = useMemo(() => buildWordQuiz(words, n * 100 + rec.rounds.length), [words, n, rec.rounds.length]);
  const passRound = rec.rounds.find(r => r.score >= WORDS_PASS);
  const sw = useMemo(() => sentenceTasks(words, passRound?.missed ?? [], n, rec.sentences), [words, passRound, n, rec.sentences]);
  const sentCount = sw.filter(w => rec.sentences.some(s => s.word === w.en && s.status !== "redo")).length;
  const done = passedQuiz && sentCount >= SENTENCES;

  useEffect(() => {
    if (!ready || !rec.rounds.length) return;
    const old = p.units[n]?.words;
    const r = { passed: done, score: best, total: 10, tries: rec.rounds.length, at: Date.now(), detail: { sentences: sentCount } };
    if (old && old.passed === r.passed && old.score === r.score && old.tries === r.tries && (old.detail as { sentences?: number })?.sentences === sentCount) return;
    setP(withStep(p, n, "words", r));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, done, best, rec.rounds.length, sentCount]);

  if (!ready || (stage == null && !passedQuiz)) return <div aria-busy="true" />;
  const last = rec.rounds[rec.rounds.length - 1];

  return (
    <>
      <Link className="back-link" href={`/${lv}/${n}`}>← Unit {n}: {u.title}</Link>
      <div className="pr-top"><div><h1>Words · Soʻzlar</h1><p>{u.words?.length} new words → a 10-question quiz ({WORDS_PASS}/10 to pass) → {SENTENCES} sentences of your own.</p></div>
        {rec.rounds.length > 0 && <span className="tag">{rec.rounds.length} {rec.rounds.length === 1 ? "round" : "rounds"} · best {best}/10</span>}</div>

      {stage === "cards" && <>
        <div className="panel">
          <p className="muted" style={{ marginTop: 0 }}>Read every word and its example. Tap 🔊 to hear it, then say it out loud. Verbs show their three forms (V1 · V2 · V3). · Har bir soʻzni oʻqing, 🔊 ni bosib tinglang va ovoz chiqarib ayting. Feʼllarning uchta shakli berilgan.</p>
          <div className="wordgrid">{words.map(w => <div className="wcard" key={w.en}>
            <div className="wtop"><b>{w.en}</b><Say text={w.en} /></div>
            {isVerbWord(w) && <small className="vforms" aria-label="Verb forms">{verbParts(w.en).join(" · ")}</small>}
            <span lang="uz">{w.uz}</span>
            <div className="wex"><i>{w.ex}</i><Say text={w.ex} label={`Listen to the example: ${w.ex}`} /></div>
            {w.exUz && <small className="exuz" lang="uz">{w.exUz}</small>}
          </div>)}</div>
        </div>
        <div className="qbtns"><button className="btn" type="button" onClick={() => { setRec({ ...rec, rounds: [...rec.rounds, { score: 0, at: Date.now(), missed: [], left: true }] }); setStage("quiz"); }} data-main-action>Iʼm ready: start the quiz</button></div>
      </>}

      {stage === "quiz" && <Quiz key={rec.rounds.length} qs={qs} onDone={(score, missed) => { setRec({ ...rec, rounds: [...rec.rounds.slice(0, -1), { score, at: Date.now(), missed }] }); setStage("score"); }} />}

      {stage === "score" && last && <div className="res-hero" style={{ marginBottom: 18 }}>
        <div className="girih" /><div className="res-star star">{last.score}/10</div>
        <div><h2>{last.score >= WORDS_PASS ? "Great! Now your own sentences." : "Not yet. Learn the words again."}</h2>
          <p>{last.score >= WORDS_PASS ? `Write ${SENTENCES} sentences of your own. Your Supervisor will check them.` : `You need ${WORDS_PASS}/10. The next quiz has different questions.`}<br />
            <span lang="uz">{last.score >= WORDS_PASS ? "Oʻzingiz gap tuzing. Nazoratchingiz tekshiradi." : `Oʻtish uchun ${WORDS_PASS}/10 kerak.`}</span></p>
          {last.score < WORDS_PASS && <div className="qbtns"><button className="btn saffron" type="button" onClick={() => setStage("cards")} data-main-action>Study the words again</button></div>}
        </div>
      </div>}

      {passedQuiz && (stage == null || stage === "score") && <>
        <h2 style={{ margin: "10px 0 6px" }}>Your own sentences · Oʻz gaplaringiz</h2>
        <p className="muted" style={{ marginTop: 0 }}>One sentence for each word, at least {MIN_WORDS} words. Pasting is off. Your Supervisor sees how you typed it.</p>
        {sw.map(w => <SentenceTask key={w.en + (rec.sentences.find(s => s.word === w.en)?.status ?? "")} w={w} rec={rec.sentences.find(s => s.word === w.en)}
          save={(text, stats) => setRec({ ...rec, sentences: [...rec.sentences.filter(s => s.word !== w.en), { word: w.en, text, status: "pending", stats, at: Date.now() }] })} />)}
        {done && <div className="go-practice"><div><h3>Words step done ✓</h3><p>Your Supervisor will check your sentences.</p></div><Link className="btn" href={`/${lv}/${n}`} data-main-action>Back to Unit {n}</Link></div>}
      </>}
    </>
  );
}

export default function Page({ params }: { params: Promise<{ unit: string }> }) {
  const lv = useLevel();
  const n = Number(use(params).unit);
  return <Shell><UnitGate unit={n}>{UNITS[lv][n - 1]?.words ? <Words n={n} /> : <p>No words yet.</p>}</UnitGate></Shell>;
}
