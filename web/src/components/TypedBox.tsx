"use client";
import { useEffect, useRef, useState } from "react";
import { emptyStats, onInput, onKey, type TypingStats } from "@/lib/typing";

/** A text box that blocks pasting and dropping, and records how the text was typed (for the Supervisor). */
export function TypedBox({ value, stats, onChange, rows = 3, label, placeholder, disabled }: {
  value: string; stats: TypingStats | null; onChange: (text: string, stats: TypingStats) => void;
  rows?: number; label: string; placeholder?: string; disabled?: boolean;
}) {
  const st = useRef<TypingStats>(stats ?? emptyStats());
  const last = useRef<number | null>(null);
  const prev = useRef(value.length);
  const counted = useRef(false);
  const [warn, setWarn] = useState(false);

  useEffect(() => { if (stats) st.current = stats; }, [stats]);
  useEffect(() => {
    const f = () => { if (document.hidden && prev.current > 0) { st.current = { ...st.current, leaves: st.current.leaves + 1 }; onChange(value, st.current); } };
    document.addEventListener("visibilitychange", f);
    return () => document.removeEventListener("visibilitychange", f);
  });

  const blocked = () => { st.current = { ...st.current, pastes: st.current.pastes + 1 }; setWarn(true); onChange(value, st.current); };

  return (
    <>
      <textarea className="ans" rows={rows} aria-label={label} placeholder={placeholder} value={value} disabled={disabled}
        autoComplete="off" autoCorrect="off" spellCheck={false} style={{ resize: "vertical", lineHeight: 1.5 }}
        onPaste={e => { e.preventDefault(); blocked(); }}
        onDrop={e => { e.preventDefault(); blocked(); }}
        onBeforeInput={e => {
          const t = (e.nativeEvent as InputEvent).inputType ?? "insertText";
          if (/insertFrom(Paste|Drop|Yank)|insertFromPasteAsQuotation/.test(t)) { e.preventDefault(); blocked(); return; }
          if (!counted.current) { counted.current = true; st.current = { ...st.current, sittings: st.current.sittings + 1 }; }
          const r = onKey(st.current, t, Date.now(), last.current);
          st.current = r.s; last.current = r.last;
        }}
        onChange={e => {
          const text = e.target.value;
          st.current = onInput(st.current, prev.current, text.length, text, Date.now());
          prev.current = text.length;
          onChange(text, st.current);
        }} />
      {warn && <p className="err" role="alert">Pasting is turned off: type your own words. · Nusxa qoʻyish oʻchirilgan: oʻzingiz yozing.</p>}
    </>
  );
}
