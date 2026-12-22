"use client";
import { createContext, useContext, Fragment } from "react";

/** Glossary of hard words (English → Uzbek). Words in it become tappable in English text. */
export const GlossaryCtx = createContext<{ words: Record<string, string>; show: (w: string, el: HTMLElement) => void } | null>(null);

function Plain({ text, gloss }: { text: string; gloss: boolean }) {
  const g = useContext(GlossaryCtx);
  if (!gloss || !g) return <>{text}</>;
  const parts = text.split(/(\b[A-Za-z][A-Za-z'-]*\b)/g);
  const seen = new Set<string>();
  return <>{parts.map((p, i) => {
    const k = p.toLowerCase();
    if (g.words[k] && !seen.has(k)) {
      seen.add(k);
      return <button key={i} type="button" className="w" onClick={e => g.show(k, e.currentTarget)}>{p}</button>;
    }
    return <Fragment key={i}>{p}</Fragment>;
  })}</>;
}

interface Seg { text: string; bold: boolean; italic: boolean; struck: boolean }
/** Stars switch a style on or off, so one style may sit inside the other: *May is **my** month*, **the verb *be***. */
function segments(text: string): Seg[] {
  const out: Seg[] = [];
  let bold = false, italic = false, struck = false;
  for (const p of text.split(/(\*{1,3}|~~)/)) {
    if (p === "~~") struck = !struck;
    else if (p === "*") italic = !italic;
    else if (p === "**") bold = !bold;
    else if (p === "***") { bold = !bold; italic = !italic; }
    else if (p) out.push({ text: p, bold, italic, struck });
  }
  return out;
}

/** Light markup: **bold** (key form), *italic* (an English word inside Uzbek, or a term), ~~struck~~ (a wrong form). */
export function Rich({ text, gloss = false }: { text: string; gloss?: boolean }) {
  return <>{segments(text).map((s, i) => {
    let node = s.bold || s.italic || s.struck ? <>{s.text}</> : <Plain text={s.text} gloss={gloss} />;
    if (s.bold) node = <mark>{node}</mark>;
    if (s.italic) node = <em>{node}</em>;
    if (s.struck) node = <span className="wrong">{node}</span>;
    return <Fragment key={i}>{node}</Fragment>;
  })}</>;
}

/** Strips the markup, for screen-reader labels and plain comparisons. */
export const plain = (s: string) => s.replace(/\*\*|~~|\*/g, "");
