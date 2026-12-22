/* Reading step: the text in paragraphs, the order of the answers, and where to look again after a wrong answer. */
import type { Reading, ReadingQ } from "@/data/reading/build";

export interface ReadRecord { rounds: { score: number; total: number; at: number; ms?: number }[] }
export const emptyRead = (): ReadRecord => ({ rounds: [] });

export const paragraphs = (r: Pick<Reading, "text">): string[] => r.text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);

/** Which paragraph (from 1) proves the answer; undefined when the question is about the whole text. */
export function proofParagraph(r: Reading, q: ReadingQ): number | undefined {
  if (!q.ev) return undefined;
  const i = paragraphs(r).findIndex(p => p.includes(q.ev!));
  return i < 0 ? undefined : i + 1;
}

/** The answers in a mixed but steady order, so the right one is not always first. */
export function optionOrder(q: ReadingQ, seed: number): string[] {
  if (q.fixed) return q.fixed;
  const h = (s: string) => { let x = 2166136261 ^ seed; for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619) >>> 0; x ^= x >>> 15; return Math.imul(x, 2246822519) >>> 0; };
  return [...q.options].sort((a, b) => h(a) - h(b));
}

export type Piece = { text: string; uz?: string };
/** Splits a paragraph so each help word can be tapped; a word opens only at its first place in the whole text. */
export function withHelp(paras: string[], words: { en: string; uz: string }[]): Piece[][] {
  const left = new Map(words.map(w => [w.en.toLowerCase(), w.uz]));
  if (!left.size) return paras.map(p => [{ text: p }]);
  const re = new RegExp(`\\b(${[...left.keys()].sort((a, b) => b.length - a.length).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "gi");
  return paras.map(p => {
    const out: Piece[] = [];
    let last = 0;
    for (const m of p.matchAll(re)) {
      const uz = left.get(m[0].toLowerCase());
      if (uz == null) continue;
      left.delete(m[0].toLowerCase());
      if (m.index > last) out.push({ text: p.slice(last, m.index) });
      out.push({ text: m[0], uz });
      last = m.index + m[0].length;
    }
    if (last < p.length) out.push({ text: p.slice(last) });
    return out;
  });
}
