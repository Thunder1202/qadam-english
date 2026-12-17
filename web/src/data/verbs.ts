/* Irregular verbs (V1 · V2 · V3). The first 72 are copied from app/data/grammar.js; the rest are in verbs-extra.ts. */
import { EXTRA_VERBS } from "./verbs-extra";

const BASE: [string, string, string, string][] = [["be","was / were","been","boʻlmoq"],
  ["become","became","become","aylanmoq, boʻlib qolmoq"],
  ["begin","began","begun","boshlamoq"],
  ["break","broke","broken","sindirmoq"],
  ["bring","brought","brought","olib kelmoq"],
  ["build","built","built","qurmoq"],
  ["buy","bought","bought","sotib olmoq"],
  ["catch","caught","caught","tutmoq"],
  ["choose","chose","chosen","tanlamoq"],
  ["come","came","come","kelmoq"],
  ["cost","cost","cost","turmoq (narx)"],
  ["cut","cut","cut","kesmoq"],
  ["do","did","done","qilmoq"],
  ["draw","drew","drawn","chizmoq"],
  ["drink","drank","drunk","ichmoq"],
  ["drive","drove","driven","haydamoq"],
  ["eat","ate","eaten","yemoq"],
  ["fall","fell","fallen","yiqilmoq"],
  ["feel","felt","felt","his qilmoq"],
  ["fight","fought","fought","urushmoq"],
  ["find","found","found","topmoq"],
  ["fly","flew","flown","uchmoq"],
  ["forget","forgot","forgotten","unutmoq"],
  ["forgive","forgave","forgiven","kechirmoq"],
  ["get","got","got","olmoq"],
  ["give","gave","given","bermoq"],
  ["go","went","gone","bormoq"],
  ["grow","grew","grown","oʻsmoq"],
  ["have","had","had","ega boʻlmoq"],
  ["hear","heard","heard","eshitmoq"],
  ["hide","hid","hidden","yashirmoq"],
  ["hit","hit","hit","urmoq"],
  ["hold","held","held","ushlamoq"],
  ["keep","kept","kept","saqlamoq"],
  ["know","knew","known","bilmoq"],
  ["lead","led","led","boshqarmoq"],
  ["leave","left","left","tark etmoq"],
  ["lend","lent","lent","qarz bermoq"],
  ["lose","lost","lost","yoʻqotmoq"],
  ["make","made","made","yasamoq"],
  ["meet","met","met","uchrashmoq"],
  ["pay","paid","paid","toʻlamoq"],
  ["put","put","put","qoʻymoq"],
  ["read","read","read","oʻqimoq"],
  ["ride","rode","ridden","minmoq"],
  ["ring","rang","rung","jiringlamoq"],
  ["rise","rose","risen","koʻtarilmoq"],
  ["run","ran","run","yugurmoq"],
  ["say","said","said","aytmoq"],
  ["see","saw","seen","koʻrmoq"],
  ["sell","sold","sold","sotmoq"],
  ["send","sent","sent","yubormoq"],
  ["shine","shone","shone","porlamoq"],
  ["show","showed","shown","koʻrsatmoq"],
  ["sing","sang","sung","qoʻshiq aytmoq"],
  ["sit","sat","sat","oʻtirmoq"],
  ["sleep","slept","slept","uxlamoq"],
  ["speak","spoke","spoken","gapirmoq"],
  ["spend","spent","spent","sarflamoq"],
  ["stand","stood","stood","turmoq"],
  ["steal","stole","stolen","oʻgʻirlamoq"],
  ["swim","swam","swum","suzmoq"],
  ["take","took","taken","olmoq"],
  ["teach","taught","taught","oʻrgatmoq"],
  ["tell","told","told","aytib bermoq"],
  ["think","thought","thought","oʻylamoq"],
  ["throw","threw","thrown","otmoq"],
  ["understand","understood","understood","tushunmoq"],
  ["wake","woke","woken","uygʻonmoq"],
  ["wear","wore","worn","kiymoq"],
  ["win","won","won","yutmoq"],
  ["write","wrote","written","yozmoq"]];

export type Group = "AAA" | "ABA" | "ABB" | "ABC";
export interface Verb { v1: string; v2: string; v3: string; uz: string; group: Group }

export const GROUPS: Record<Group, { en: string; uz: string; example: string }> = {
  AAA: { en: "All three are the same", uz: "Uchala shakl bir xil", example: "cut – cut – cut" },
  ABA: { en: "V1 and V3 are the same", uz: "V1 va V3 bir xil", example: "come – came – come" },
  ABB: { en: "V2 and V3 are the same", uz: "V2 va V3 bir xil", example: "bring – brought – brought" },
  ABC: { en: "All three are different", uz: "Uchala shakl har xil", example: "go – went – gone" },
};

export const splitForms = (s: string) => s.split("/").map(x => x.trim()).filter(x => x && x !== "—");

export function groupOf(v1: string, v2: string, v3: string): Group {
  const a = splitForms(v2)[0], b = splitForms(v3)[0];
  if (v1 === a && v1 === b) return "AAA";
  if (v1 === b) return "ABA";
  if (a === b) return "ABB";
  return "ABC";
}

export const VERBS: Verb[] = [...BASE, ...EXTRA_VERBS]
  .map(([v1, v2, v3, uz]) => ({ v1, v2, v3, uz, group: groupOf(v1, v2, v3) }))
  .sort((x, y) => x.v1.localeCompare(y.v1));

/** For checking students' sentences: take → [took, taken]. */
export const IRREGULAR_PAST: Record<string, string[]> = Object.fromEntries(
  VERBS.map(v => [v.v1, Array.from(new Set([...splitForms(v.v2), ...splitForms(v.v3)]))]));
