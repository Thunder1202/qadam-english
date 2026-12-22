import { describe, it, expect } from "vitest";
import { CORE, A1_WORDS } from "../wordlists/a1";
import { A2_WORDS } from "../wordlists/a2";
import { UNITS } from "../content";
import { knownShare } from "@/lib/levelfit";
import { LEVEL_IDS, type LevelId } from "@/lib/level";
import { optionOrder, paragraphs, proofParagraph, withHelp } from "@/lib/reading";
import { loadReadings } from "./index";

/** Words in a text (unit 1 → unit 18) and the longest average sentence allowed at each level. */
const FIT: Record<LevelId, { from: [number, number]; to: [number, number]; sentence: number }> = {
  a1: { from: [35, 85], to: [90, 145], sentence: 10 },
  a2: { from: [95, 145], to: [130, 175], sentence: 12 },
  b1: { from: [150, 210], to: [200, 270], sentence: 16 },
  b2: { from: [220, 300], to: [250, 340], sentence: 20 },
  c1: { from: [290, 400], to: [300, 440], sentence: 25 },
};
const words = (s: string) => s.match(/[A-Za-z0-9]+(?:[’'.,-][A-Za-z0-9]+)*/g) ?? [];
const plain = (s: string) => s.replace(/\*/g, "");
const all = Object.fromEntries(await Promise.all(LEVEL_IDS.map(async lv => [lv, await loadReadings[lv]()] as const)));

describe.each(LEVEL_IDS)("reading %s", lv => {
  const list = all[lv];
  it("has a text for every unit", () => expect(list.length).toBe(UNITS[lv].length));

  it("has texts of the right length, growing through the level, in sentences of the right length", () => {
    const f = FIT[lv], bad: string[] = [];
    list.forEach((r, i) => {
      const t = plain(r.text), n = words(t).length, k = i / 17;
      const lo = f.from[0] + (f.to[0] - f.from[0]) * k, hi = f.from[1] + (f.to[1] - f.from[1]) * k;
      const s = n / t.split(/[.!?]+["”')]*\s+|\n+/).filter(x => words(x).length).length;
      if (n < lo || n > hi) bad.push(`unit ${i + 1}: ${n} words, should be ${Math.round(lo)}–${Math.round(hi)}`);
      if (s > f.sentence) bad.push(`unit ${i + 1}: ${s.toFixed(1)} words a sentence`);
    });
    expect(bad).toEqual([]);
  });

  it("asks 5 questions a text, with different options, and proves each answer in the text", () => {
    const bad: string[] = [];
    list.forEach((r, i) => {
      const at = `unit ${i + 1}`;
      if (r.questions.length !== 5) bad.push(`${at}: ${r.questions.length} questions`);
      if (new Set(r.questions.map(q => q.q)).size !== 5) bad.push(`${at}: same question twice`);
      for (const q of r.questions) {
        if (new Set(q.options.map(o => o.toLowerCase())).size !== q.options.length || q.options.length < 2) bad.push(`${at}: options of "${q.q}"`);
        if (q.ev && !proofParagraph(r, q)) bad.push(`${at}: proof not in the text: ${q.ev}`);
        if (q.fixed && q.options[0] !== "Not given" && !q.ev) bad.push(`${at}: no proof for "${q.q}"`);
        if ((lv === "a1" || lv === "a2" || lv === "b1") !== !!q.qUz) bad.push(`${at}: Uzbek for "${q.q}"`);
        if (optionOrder(q, 1).slice().sort().join() !== (q.fixed ?? q.options).slice().sort().join()) bad.push(`${at}: order of "${q.q}"`);
      }
      if (r.questions.filter(q => !q.ev && q.options[0] !== "Not given").length > 1) bad.push(`${at}: more than one question without proof`);
    });
    expect(bad).toEqual([]);
  });

  it("can't be passed by always choosing the longest, or the same place, or 'True'", () => {
    const choice = list.flatMap((r, i) => r.questions.map((q, k) => ({ q, seed: (i + 1) * 10 + k }))).filter(x => !x.q.fixed);
    const longest = choice.filter(({ q }) => q.options.slice(1).every(o => o.length < q.options[0].length)).length / choice.length;
    expect(longest).toBeLessThan(0.45);
    for (const place of [0, 1, 2]) expect(choice.filter(({ q, seed }) => optionOrder(q, seed)[place] === q.options[0]).length / choice.length).toBeLessThan(0.45);
    const tf = list.flatMap(r => r.questions).filter(q => q.fixed);
    for (const a of tf[0].fixed!) expect(tf.filter(q => q.options[0] === a).length / tf.length, a).toBeGreaterThan(0.15);
  });

  it("explains 4–6 words that are really in the text, in correct Uzbek letters", () => {
    const bad: string[] = [];
    list.forEach((r, i) => {
      const at = `unit ${i + 1}`;
      if (r.words.length < 4 || r.words.length > 6) bad.push(`${at}: ${r.words.length} help words`);
      const shown = withHelp(paragraphs(r), r.words).flat().filter(x => x.uz).length;
      if (shown !== r.words.length) bad.push(`${at}: ${shown} of ${r.words.length} help words found`);
      for (const s of [...r.words.map(w => w.uz), ...r.questions.map(q => q.qUz ?? "")]) if (/[oOgG]['’`‘]/.test(s) || /\w['`]\w/.test(s)) bad.push(`${at}: apostrophe in ${s}`);
      if (r.words.some(w => !w.uz)) bad.push(`${at}: help word without Uzbek`);
      if (/\buncle\b/i.test(r.text + JSON.stringify(r.questions))) bad.push(`${at}: word not used on this site`);
    });
    expect(bad).toEqual([]);
  });
});

describe.each(["a1", "a2", "b1"] as const)("words in reading %s", lv => {
  it("are words the student knows by that unit, or help words (A1 and A2: 95%; B1: 89% of the words counted here, as the A2 list leaves out many everyday words)", () => {
    const bad: string[] = [];
    all[lv].forEach((r, i) => {
      const k = new Set([...CORE, ...A1_WORDS, ...(lv === "a1" ? [] : A2_WORDS)]);
      for (const u of [...(lv === "a1" ? [] : UNITS.a1), ...(lv === "b1" ? UNITS.a2 : []), ...UNITS[lv].slice(0, i + 1)]) for (const w of u.words ?? []) for (const p of w.en.toLowerCase().split(/\s+/)) k.add(p);
      for (const w of r.words) for (const p of w.en.toLowerCase().split(/\s+/)) k.add(p);
      const f = knownShare(plain(r.text) + " " + r.questions.map(q => [q.q, ...(q.fixed ? [] : q.options)].join(" ")).join(" "), k);
      if (f.share < (lv === "b1" ? 0.89 : 0.95)) bad.push(`unit ${i + 1}: ${(f.share * 100).toFixed(1)}%: ${[...new Set(f.unknown)].join(", ")}`);
    });
    expect(bad).toEqual([]);
  });
});
