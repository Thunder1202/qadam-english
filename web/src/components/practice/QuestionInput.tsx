"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Question } from "@/lib/types";
import { Rich, plain } from "../lesson/Rich";

/** Stable shuffle per question, so options don't jump around between tries. */
function shuffled<T>(arr: T[], seed: string): T[] {
  let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) | 0;
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) | 0; const j = Math.abs(h) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function Prompt({ q }: { q: Question }) {
  if (q.kind === "type") {
    const parts = q.prompt.split(/_{2,}/);
    return <div className="prompt">{parts.map((p, i) => <span key={i}><Rich text={p} />{i < parts.length - 1 && <span className="blank" aria-label="blank" />}</span>)}</div>;
  }
  if (q.kind === "mistake" || q.kind === "order") return null;
  return <div className="prompt" lang={q.kind === "translate" ? "uz" : undefined}><Rich text={q.prompt} /></div>;
}

/** The answer controls for each kind of question. Calls submit(text) with what the student gave. */
export function QuestionInput({ q, disabled, submit, tryNo }: { q: Question; disabled: boolean; submit: (given: string) => void; tryNo: 1 | 2 }) {
  const [text, setText] = useState("");
  const [picked, setPicked] = useState<number | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { setText(""); setPicked(null); setOrder([]); if (!disabled) ref.current?.focus({ preventScroll: true }); }, [q.id, tryNo, disabled]);
  const words = useMemo(() => (q.kind === "order" ? shuffled(q.words ?? [], q.id) : []), [q]);
  const options = useMemo(() => (q.kind === "choose" ? shuffled(q.options ?? [], q.id) : q.kind === "rightwrong" ? ["right", "wrong"] : []), [q]);

  if (q.kind === "choose" || q.kind === "rightwrong") {
    return (
      <div className="opts" style={{ gridTemplateColumns: options.length === 2 ? "1fr 1fr" : undefined }}>
        {options.map(o => <button type="button" key={o} className="opt" disabled={disabled} onClick={() => submit(o)}>
          {q.kind === "rightwrong" ? (o === "right" ? "✓ Right · Toʻgʻri" : "✗ Wrong · Xato") : <Rich text={o} />}
        </button>)}
      </div>
    );
  }

  if (q.kind === "order") {
    return (
      <form onSubmit={e => { e.preventDefault(); if (order.length) submit(order.map(i => words[i]).join(" ")); }}>
        <div className="slot" aria-label="Your sentence" aria-live="polite">
          {order.map((i, k) => <button type="button" key={k} className="wchip" disabled={disabled} onClick={() => setOrder(order.filter((_, x) => x !== k))}>{words[i]}</button>)}
        </div>
        <div className="wordline">
          {words.map((w, i) => <button type="button" key={i} className={`wchip ${order.includes(i) ? "used" : ""}`} disabled={disabled || order.includes(i)} onClick={() => setOrder([...order, i])}>{w}</button>)}
        </div>
        <div className="qbtns">
          <button className="btn" type="submit" disabled={disabled || order.length < words.length}>Check · Tekshirish</button>
          <button className="btn ghost" type="button" disabled={disabled || !order.length} onClick={() => setOrder([])}>Clear</button>
        </div>
      </form>
    );
  }

  if (q.kind === "mistake") {
    const ws = q.prompt.split(" ");
    return (
      <form onSubmit={e => { e.preventDefault(); if (picked == null || !text.trim()) return; submit(picked === q.badIndex ? text : `[${plain(ws[picked])}] ${text}`); }}>
        <p className="muted" style={{ margin: "0 0 10px", fontSize: 15 }}>1. Tap the wrong word · Xato soʻzni bosing</p>
        <div className="wordline">{ws.map((w, i) => <button type="button" key={i} className={`wchip ${picked === i ? "bad" : ""}`} aria-pressed={picked === i} disabled={disabled} onClick={() => setPicked(i)}><Rich text={w} /></button>)}</div>
        <div className="fixrow">
          <label htmlFor="fix">2. Correct it:</label>
          <input id="fix" ref={ref} className="ans" aria-label="Your answer: the right word" autoComplete="off" autoCapitalize="off" spellCheck={false} value={text} disabled={disabled || picked == null} onChange={e => setText(e.target.value)} />
        </div>
        <div className="qbtns"><button className="btn" type="submit" disabled={disabled || picked == null || !text.trim()}>Check · Tekshirish</button></div>
      </form>
    );
  }

  return (
    <form onSubmit={e => { e.preventDefault(); if (text.trim()) submit(text); }}>
      <input ref={ref} className="ans" aria-label={q.kind === "type" ? "Your answer: the missing word" : "Your answer: the whole sentence"}
        placeholder={q.kind === "type" ? "Type the missing word(s)" : q.kind === "translate" ? "Type it in English" : "Type the whole sentence"}
        autoComplete="off" autoCapitalize="off" spellCheck={false} value={text} disabled={disabled} onChange={e => setText(e.target.value)} />
      <div className="qbtns"><button className="btn" type="submit" disabled={disabled || !text.trim()}>Check · Tekshirish</button></div>
    </form>
  );
}
