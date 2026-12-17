"use client";
import { createContext, useContext, Fragment } from "react";

/** Glossary of hard words (English → Uzbek). Words in it become tappable in English text. */
export const GlossaryCtx = createContext<{ words: Record<string, string>; show: (w: string, el: HTMLElement) => void } | null>(null);

const TOKEN = /(\*\*[^*]+\*\*|~~[^~]+~~|\*[^*]+\*)/g;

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

/** Light markup: **bold** (key form), *italic* (an English word inside Uzbek, or a term), ~~struck~~ (a wrong form). */
export function Rich({ text, gloss = false }: { text: string; gloss?: boolean }) {
  return <>{text.split(TOKEN).map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**") && p.length > 4) return <mark key={i}>{p.slice(2, -2)}</mark>;
    if (p.startsWith("~~") && p.endsWith("~~") && p.length > 4) return <span key={i} className="wrong">{p.slice(2, -2)}</span>;
    if (p.startsWith("*") && p.endsWith("*") && p.length > 2) return <em key={i}>{p.slice(1, -1)}</em>;
    return <Plain key={i} text={p} gloss={gloss} />;
  })}</>;
}

/** Strips the markup, for screen-reader labels and plain comparisons. */
export const plain = (s: string) => s.replace(/\*\*|~~|\*/g, "");
