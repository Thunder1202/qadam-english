"use client";
import { useState } from "react";
import { Shell } from "@/components/Shell";
import { Prompt, QuestionInput } from "@/components/practice/QuestionInput";
import { PLACEMENT } from "@/data/placement";
import { isRight } from "@/lib/check";
import { useUserValue } from "@/lib/hooks";
import { LEVEL_CODE, LEVEL_IDS } from "@/lib/level";
import { placementResult, PLACEMENT_KEY, type SavedPlacement } from "@/lib/placement";

/* The optional level test. Nothing is saved until the last answer, so leaving halfway starts it again. */
function LevelTest() {
  const [saved, save] = useUserValue<SavedPlacement | null>(PLACEMENT_KEY, null);
  const [i, setI] = useState<number | null>(null); // null: the start screen
  const [right, setRight] = useState([0, 0, 0, 0]);
  const [result, setResult] = useState<SavedPlacement | null>(null);
  const shown = result ?? (i === null ? saved : null);

  function submit(given: string) {
    const q = PLACEMENT[i!];
    const next = right.map((n, k) => (k === q.part - 1 && isRight(given, q.accepted, q) ? n + 1 : n));
    setRight(next);
    if (i! + 1 < PLACEMENT.length) { setI(i! + 1); return; }
    const r: SavedPlacement = { ...placementResult(next), at: Date.now() };
    save(r);
    setResult(r);
    setI(null);
  }
  function start() { setRight([0, 0, 0, 0]); setResult(null); setI(0); }

  if (i !== null) {
    const q = PLACEMENT[i];
    return (
      <div className="panel">
        <p className="muted" style={{ marginTop: 0 }}>Question {i + 1} of {PLACEMENT.length} · Part {q.part}: {LEVEL_CODE[LEVEL_IDS[q.part - 1]]}</p>
        {q.text && <p style={{ borderLeft: "3px solid var(--saffron)", padding: "4px 0 4px 14px", lineHeight: 1.6 }}>{q.text}</p>}
        <Prompt q={q} />
        <QuestionInput key={q.id} q={q} disabled={false} submit={submit} tryNo={1} />
        <p className="muted" style={{ marginBottom: 0, fontSize: 13.5 }}>Don't know? Guess and go on: the questions get harder on purpose. · Bilmasangiz, taxmin qiling: savollar ataylab qiyinlashib boradi.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      {shown && <div className="fb ok" role="status" style={{ marginTop: 0, marginBottom: 18 }}>
        <b>Suggested starting level: {LEVEL_CODE[shown.suggest]} · Tavsiya etilgan daraja: {LEVEL_CODE[shown.suggest]}</b>
        <ul style={{ margin: "8px 0 0" }}>{shown.parts.map((n, k) => <li key={k}>{LEVEL_CODE[LEVEL_IDS[k]]}: {n}/8</li>)}</ul>
        {shown.note && <p style={{ marginBottom: 0 }}>{shown.note}</p>}
        <p style={{ marginBottom: 0 }}>Your teacher decides where you start. · Qayerdan boshlashni oʻqituvchingiz hal qiladi.</p>
      </div>}
      <h3 style={{ marginBottom: 6 }}>Level test · Daraja testi</h3>
      <p className="muted" style={{ marginTop: 0 }}>32 questions, about 15 minutes. Four parts, from A1 to B2: easy at first, then harder. It's fine not to know the hard ones. · 32 ta savol, taxminan 15 daqiqa. Toʻrt qism, A1 dan B2 gacha: avval oson, keyin qiyinroq. Qiyinlarini bilmaslik – normal holat.</p>
      <button className="btn" type="button" onClick={start} data-main-action>{shown ? "Take it again · Qayta topshirish" : "Start · Boshlash"}</button>
    </div>
  );
}

export default function Page() {
  return <Shell><h1 style={{ marginBottom: 14 }}>Level test</h1><LevelTest /></Shell>;
}
