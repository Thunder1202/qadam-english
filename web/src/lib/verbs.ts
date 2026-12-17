import type { Question } from "./types";
import { GROUPS, splitForms, type Verb, type Group } from "@/data/verbs";

export const verbGroup = (v: Verb): Group => v.group;
export type Ask = "v2" | "v3" | "both";

const ASK: Record<Ask, [string, string]> = {
  v2: ["V2 (past simple)", "V2 (oʻtgan zamon)"],
  v3: ["V3 (past participle)", "V3 (uchinchi shakl)"],
  both: ["V2 and V3", "V2 va V3"],
};

/** One question per verb, for the two-tries practice engine. */
export function verbDrill(verbs: Verb[], ask: Ask): Question[] {
  return verbs.map(v => {
    const two = splitForms(v.v2), three = splitForms(v.v3);
    const accepted = ask === "v2" ? two : ask === "v3" ? three : two.flatMap(a => three.map(b => `${a} ${b}`));
    const g = GROUPS[v.group];
    return {
      id: `verb-${ask}-${v.v1}`,
      kind: "type",
      prompt: `**${v.v1}** → ${ASK[ask][0]}: ___`,
      accepted,
      hint: ask === "v3"
        ? [`V3 goes after *have*: "I have ___ it." Say it out loud.`, `V3 *have* dan keyin keladi: "I have ___ it." Ovoz chiqarib ayting.`]
        : [`V2 is the past: "Yesterday I ___." Say it out loud.${ask === "both" ? " Then V3: \"I have ___.\"" : ""}`, `V2 – oʻtgan zamon: "Yesterday I ___." Ovoz chiqarib ayting.`],
      why: [`**${v.v1} – ${v.v2} – ${v.v3}**. Group ${v.group}: ${g.en.toLowerCase()} (like ${g.example}).`, `${v.uz}: **${v.v1} – ${v.v2} – ${v.v3}**. ${v.group} guruhi: ${g.uz.toLowerCase()}.`],
      tr: v.uz,
      topic: "Irregular verbs",
    } satisfies Question;
  });
}

/** Verbs for a drill round: not-yet-learned first, in a different order each round. */
export function pickDrillVerbs(verbs: Verb[], learned: string[], count: number, seed: number): Verb[] {
  const key = (v: Verb) => ((v.v1.length * 131 + v.v1.charCodeAt(0) * 17 + seed * 7919) % 997);
  const sorted = verbs.slice().sort((a, b) => key(a) - key(b));
  const fresh = sorted.filter(v => !learned.includes(v.v1)), old = sorted.filter(v => learned.includes(v.v1));
  return [...fresh, ...old].slice(0, count);
}
