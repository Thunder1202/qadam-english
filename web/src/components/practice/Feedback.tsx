"use client";
import { useState } from "react";
import type { Question } from "@/lib/types";
import { Rich, plain } from "../lesson/Rich";

export type Fb = { kind: "right" | "tryAgain" | "shown"; q: Question; tries: string[]; practiceOnly: boolean; secondTry: boolean };

const shownAnswer = (q: Question) => q.kind === "rightwrong" ? (q.accepted[0] === "right" ? "Right · Toʻgʻri" : "Wrong · Xato") : q.accepted[0];

function Why({ q }: { q: Question }) {
  const [uz, setUz] = useState(true);
  return (
    <div className="line" style={{ gridTemplateColumns: "1fr" }}>
      <div><b>Why: </b><Rich text={q.why[0]} /></div>
      {uz ? <div lang="uz" className="uzt"><Rich text={q.why[1]} /></div> : <button type="button" className="uzbtn" onClick={() => setUz(true)}>Oʻzbekcha</button>}
    </div>
  );
}

export function Feedback({ fb }: { fb: Fb }) {
  const { q } = fb;
  if (fb.kind === "tryAgain") return (
    <div className="fb" role="status" style={{ background: "var(--saffron-bg)", border: "1px solid color-mix(in srgb,var(--saffron) 45%,transparent)" }}>
      <h4 style={{ color: "var(--ink)" }}>Not quite. Try again! <span className="uzt" style={{ fontWeight: 500, fontSize: 16 }}>· Yana urinib koʻring</span></h4>
      <div className="line" style={{ gridTemplateColumns: "1fr", borderTop: 0 }}>
        <div>You wrote: <b>{fb.tries[0]}</b></div>
        <div><b>Hint: </b><Rich text={q.hint[0]} /></div>
        <div lang="uz" className="uzt"><Rich text={q.hint[1]} /></div>
      </div>
    </div>
  );
  if (fb.kind === "right") return (
    <div className="fb ok" role="status">
      <h4>{fb.secondTry ? "Right on the second try!" : "Right!"} <span style={{ fontWeight: 500, fontSize: 16 }} lang="uz">· Toʻgʻri!</span></h4>
      {fb.secondTry && <div className="line"><span>First try</span><span className="yours">{fb.tries[0]}</span></div>}
      <Why q={q} />
      <div className="line"><span>Uzbek</span><span lang="uz">{q.tr}</span></div>
    </div>
  );
  return (
    <div className="fb bad" role="status" style={{ background: "var(--surface-2)" }}>
      <h4>Here is the answer <span style={{ fontWeight: 500, fontSize: 16 }} lang="uz">· Toʻgʻri javob</span></h4>
      <div className="line"><span>You wrote</span><span>{fb.tries.map((t, i) => <span key={i} className="yours" style={{ marginRight: 12 }}>{t}</span>)}</span></div>
      <div className="line"><span>Right answer</span><span className="right">{plain(shownAnswer(q))}</span></div>
      <Why q={q} />
      <div className="line"><span>Uzbek</span><span lang="uz">{q.tr}</span></div>
      {!fb.practiceOnly && <div className="back">↻ This question comes back soon, for practice only. · Bu savol keyinroq mashq uchun qaytadi.</div>}
    </div>
  );
}
