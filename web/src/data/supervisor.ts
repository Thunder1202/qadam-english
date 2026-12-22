/* Demo only: sample results for Malika and Javohir, so the Supervisor page has something to show.
   Aziz shows whatever was really done in this browser. Nothing is sent anywhere. */
import { store } from "@/lib/store";
import { typingReport, type TypingStats } from "@/lib/typing";
import { B1 } from "./b1";
import { LESSONS } from "./lessons";
import type { Attempt } from "@/lib/types";

const DAY = 86_400_000;

function typed(text: string, start: number, o: Partial<TypingStats> = {}): TypingStats {
  const events: TypingStats["events"] = [];
  for (let i = 8; i < text.length; i += 9) events.push({ t: start + events.length * 3000, text: text.slice(0, i) + (i % 45 === 17 ? "teh" : "") });
  events.push({ t: start + events.length * 3000, text });
  return { ms: events.length * 3000, keys: Math.round(text.length * 1.12), dels: Math.round(text.length * 0.07), big: 0, maxBig: 0, pastes: 0, leaves: 0, sittings: 1, events, ...o };
}

function grammarAttempts(unit: number, missEvery: number, showEvery: number): Attempt[] {
  return LESSONS[unit - 1].exercises.flatMap(e => e.questions).map((q, i) => {
    const res: Attempt["result"] = i % showEvery === 3 ? "shown" : i % missEvery === 2 ? "second" : "first";
    const tries = res === "first" ? [q.accepted[0]] : res === "second" ? ["wrong", q.accepted[0]] : ["was go", "goed"];
    return { qid: q.id, tries, result: res, practiceOnly: false, at: Date.now() - 2 * DAY };
  });
}

const mal1 = "Hi Sam! Thanks for your email. I am so happy to have a pen friend in England. My name is Malika and I was named after my grandmother. She chose it because it means queen. My family has an interesting history: my ancestors were traders on the Silk Road, and we inherited a very old carpet from them. It hangs in our living room. My surname comes from my great-grandfather. My little brother has a funny nickname, and everyone at school knows him by it. My grandmother tells us stories about our family every evening. What about your name? Who chose it? Write back soon! Best wishes, Malika";
const jav1 = "Dear Sam, I am Javohir. My name was chosen by my father. Our family history is interesting because my ancestors lived in Bukhara and they built houses. I inherited my grandfather's watch and I have a nickname at school. My friends call me Javi because it is short. My mother says that names are very important in Uzbekistan, because every name has a meaning and a story. My name means a jewel. My younger sister was named after our grandmother, and she is very proud of it. I think it is a good tradition to remember our ancestors in this way. Tell me about your family too. I hope you write to me soon. Javohir";

export function seedDemoStudents(): void {
  if (store.get("QD-MALI:progress", null)) return;
  const now = Date.now();
  const g1 = grammarAttempts(1, 9, 50), g2 = grammarAttempts(2, 7, 40);
  const score = (a: Attempt[]) => a.filter(x => x.result === "first").length;
  const ok = (o: object) => ({ passed: true, tries: 1, at: now - 3 * DAY, ...o });
  store.set("QD-MALI:grammar-u1", g1);
  store.set("QD-MALI:grammar-u2", g2);
  store.set("QD-MALI:words-u1", { rounds: [{ score: 9, at: now - 3 * DAY, missed: ["surname"] }], sentences: [["grow up", "I grew up in a small town near Fergana."], ["be named after", "I was named after my grandmother."], ["surname", "My surname comes from my great-grandfather."], ["nickname", "My brother has a very funny nickname."], ["be proud of", "My parents are proud of our family name."]].map(([word, text], i) => ({ word, text, status: i === 0 ? "ok" : "pending", stats: typed("x".repeat(50), now - 3 * DAY), at: now - 3 * DAY })) });
  store.set("QD-MALI:words-u2", { rounds: [{ score: 7, at: now - 2 * DAY, missed: ["postpone", "deadline", "distraction"] }, { score: 10, at: now - 2 * DAY, missed: [] }], sentences: [] });
  store.set("QD-MALI:listen-u1", { seg: [[0, 372]], duration: 372, pct: 100, plays: 2, rounds: [{ score: 3, total: 3, at: now - 3 * DAY }] });
  store.set("QD-MALI:writing-u1", { text: mal1, stats: typed(mal1, now - 3 * DAY, { sittings: 2 }), submitted: { at: now - 3 * DAY, words: 108, flags: [], line: "" }, verdict: "ok" });
  store.set("QD-MALI:verbs-learned", ["be", "become", "begin", "break", "bring", "build", "buy", "catch", "choose", "come", "cost", "cut", "do", "drink", "eat", "go", "have", "make", "see", "take"]);
  store.set("QD-MALI:progress", { units: {
    1: { grammar: ok({ score: score(g1), total: g1.length }), words: ok({ score: 9, total: 10, detail: { sentences: 5 } }), listen: ok({ score: 3, total: 3, detail: { pct: 100, plays: 2 } }), writing: ok({ score: 108, total: 100, minutes: 31, sittings: 2, detail: { flags: [] } }) },
    2: { grammar: { passed: score(g2) / g2.length >= 0.9, score: score(g2), total: g2.length, tries: 1, at: now - 2 * DAY }, words: { passed: false, score: 10, total: 10, tries: 2, at: now - 2 * DAY, detail: { sentences: 0 } } },
  }, reviews: {} });

  const j1 = grammarAttempts(1, 4, 9);
  store.set("QD-JAVO:grammar-u1", j1);
  store.set("QD-JAVO:listen-u1", { seg: [], duration: 0, pct: 0, plays: 0, rounds: [{ score: 2, total: 3, at: now - DAY }, { score: 3, total: 3, at: now - DAY }], outside: true });
  const jst = { ...typed(jav1, now - DAY), ms: 2 * 60000, dels: 1, big: 1, maxBig: 212, leaves: 4, pastes: 1 };
  const jflags = typingReport(jst, 115).flags;
  store.set("QD-JAVO:writing-u1", { text: jav1, stats: jst, submitted: { at: now - DAY, words: 115, flags: jflags, line: "" } });
  store.set("QD-JAVO:progress", { units: { 1: {
    grammar: { passed: score(j1) / j1.length >= 0.9, score: score(j1), total: j1.length, tries: 1, at: now - DAY },
    listen: { passed: true, score: 3, total: 3, tries: 2, at: now - DAY, detail: { pct: 0, plays: 0, outside: true } },
    writing: { passed: true, score: 115, total: 100, tries: 1, at: now - DAY, minutes: 2, sittings: 1, detail: { flags: jflags } },
  } }, reviews: {} });
}
