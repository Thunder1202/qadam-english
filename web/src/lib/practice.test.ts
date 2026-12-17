import { describe, it, expect } from "vitest";
import type { Attempt, Exercise, Question } from "./types";
import { startSession, answer, current, firstTryScore, attempts, goTo, restart } from "./practice";

const q = (id: string, ans: string, extra: Partial<Question> = {}): Question => ({
  id, kind: "type", prompt: "x ___", accepted: [ans], hint: ["h", "h"], why: ["w", "w"], tr: "t", ...extra,
});
const EX: Exercise[] = [
  { id: "e1", title: ["A", "A"], instr: ["i", "i"], questions: [q("q1", "went"), q("q2", "saw"), q("q3", "ate"), q("q4", "had")] },
  { id: "e2", title: ["B", "B"], instr: ["i", "i"], questions: [q("q5", "did"), q("q6", "was", { twinId: "q5" })] },
];

describe("practice engine: two tries", () => {
  it("wrong once → tryAgain, same question, the answer is not exposed", () => {
    const r = answer(startSession(EX), "goed");
    expect(r.outcome).toBe("tryAgain");
    const c = current(r.s)!;
    expect(c.q.id).toBe("q1");
    expect(c.tryNo).toBe(2);
    expect(c).not.toHaveProperty("revealed");
  });

  it("right on the first try → result first", () => {
    const r = answer(startSession(EX), "went");
    expect(r.outcome).toBe("right");
    expect(attempts(r.s)[0]).toMatchObject({ qid: "q1", result: "first", tries: ["went"], practiceOnly: false });
  });

  it("right on the second try → result second, not counted in firstTryScore", () => {
    let s = answer(startSession(EX), "goed").s;
    const r = answer(s, "went"); s = r.s;
    expect(r.outcome).toBe("right");
    expect(attempts(s)[0]).toMatchObject({ result: "second", tries: ["goed", "went"] });
    expect(firstTryScore(s)).toEqual({ right: 0, total: 1, pct: 0 });
  });

  it("wrong twice → shown, and the question comes back 2 later as practice only", () => {
    let s = answer(startSession(EX), "goed").s;
    const r = answer(s, "wented"); s = r.s;
    expect(r.outcome).toBe("shown");
    expect(attempts(s)[0]).toMatchObject({ qid: "q1", result: "shown", tries: ["goed", "wented"] });
    expect(current(s)!.q.id).toBe("q2");
    s = answer(s, "saw").s;
    expect(current(s)!.q.id).toBe("q3");
    s = answer(s, "ate").s;
    const back = current(s)!;
    expect(back.q.id).toBe("q1");
    expect(back.practiceOnly).toBe(true);
  });

  it("a returning question uses its twin when one is written", () => {
    let s = goTo(startSession(EX), 1);
    s = answer(s, "x").s; // q5 wrong
    s = answer(s, "x").s; // q5 shown
    s = answer(s, "no").s; s = answer(s, "no").s; // q6 shown → returns as its twin q5
    const order: string[] = [];
    while (current(s)) { const c = current(s)!; order.push(`${c.q.id}${c.practiceOnly ? "*" : ""}`); s = answer(s, c.q.accepted[0]).s; }
    expect(order).toEqual(["q5*", "q5*"]);
  });

  it("practice-only answers never change firstTryScore", () => {
    let s = answer(startSession(EX), "goed").s;
    s = answer(s, "no").s;            // q1 shown
    s = answer(s, "saw").s;           // q2 first
    s = answer(s, "ate").s;           // q3 first
    const before = firstTryScore(s);
    s = answer(s, "went").s;          // q1 back, practice only, right
    expect(firstTryScore(s)).toEqual(before);
    expect(before).toEqual({ right: 2, total: 3, pct: 67 });
  });

  it("first try survives reload: a shown question stays shown", () => {
    let s = answer(startSession(EX), "goed").s;
    s = answer(s, "no").s;
    const reloaded = startSession(EX, attempts(s));
    expect(attempts(reloaded).find(a => a.qid === "q1")!.result).toBe("shown");
    expect(current(reloaded)!.q.id).toBe("q2");
  });

  it("reload after one wrong try resumes at try 2 (no fresh first try)", () => {
    const s = answer(startSession(EX), "goed").s;
    const reloaded = startSession(EX, attempts(s));
    const c = current(reloaded)!;
    expect(c.q.id).toBe("q1");
    expect(c.tryNo).toBe(2);
    const r = answer(reloaded, "went");
    expect(attempts(r.s).find(a => a.qid === "q1")!.result).toBe("second");
  });

  it("restart keeps first-try results and asks every question again as practice", () => {
    let s = answer(startSession(EX), "goed").s;
    s = answer(s, "no").s;
    s = restart(s);
    expect(attempts(s).find(a => a.qid === "q1")!.result).toBe("shown");
    const c = current(s)!;
    expect(c.q.id).toBe("q1");
    expect(c.practiceOnly).toBe(true);
  });

  it("exercise is finished when its queue is empty; current is null", () => {
    let s = goTo(startSession(EX), 1);
    s = answer(s, "did").s; s = answer(s, "was").s;
    expect(current(s)).toBeNull();
  });

  it("uses fair checking (didn't = did not, capitals, punctuation)", () => {
    const ex: Exercise[] = [{ id: "e", title: ["", ""], instr: ["", ""], questions: [q("a", "I didn't go.", { kind: "full" })] }];
    expect(answer(startSession(ex), "i did not go").outcome).toBe("right");
  });
});

describe("practise the hard ones again", () => {
  it("asks only the given questions, all practice-only, scores unchanged", async () => {
    const { practiseOnly } = await import("./practice");
    let s = answer(startSession(EX), "goed").s;
    s = answer(s, "no").s; // q1 shown
    const before = firstTryScore(s);
    s = practiseOnly(s, ["q1", "q6"]);
    const seen: string[] = [];
    for (let i = 0; i < 2; i++) { const c = current(s)!; seen.push(c.q.id + (c.practiceOnly ? "*" : "")); s = answer(s, c.q.accepted[0]).s; if (!current(s)) s = goTo(s, 1); }
    expect(seen).toEqual(["q1*", "q6*"]);
    expect(firstTryScore(s)).toEqual(before);
  });
});

describe("pass mark uses the real ratio, not the rounded %", () => {
  it("43/48 (89.6%) does not pass, 44/48 does, 9/10 does", async () => {
    const { passesMark } = await import("./practice");
    expect(passesMark(43, 48)).toBe(false);
    expect(passesMark(44, 48)).toBe(true);
    expect(passesMark(9, 10)).toBe(true);
    expect(passesMark(0, 0)).toBe(false);
  });
});

describe("saved answers for questions that no longer exist", () => {
  it("are ignored: no crash, score counts only real questions", () => {
    const old: Attempt[] = [
      { qid: "gone1", tries: ["x"], result: "first", practiceOnly: false, at: 1 },
      { qid: "gone2", tries: ["x"], result: "pending", practiceOnly: false, at: 2 },
      { qid: "gone3", tries: ["x", "y"], result: "shown", practiceOnly: true, at: 3 },
    ];
    const s = startSession(EX, old);
    expect(current(s)!.q.id).toBe("q1");
    expect(attempts(s).map(a => a.qid)).not.toContain("gone1");
    expect(firstTryScore(s)).toMatchObject({ right: 0 });
  });
});
