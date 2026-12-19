import { describe, it, expect } from "vitest";
import { workEvents } from "./notify";

const wr = (x: object = {}) => ({ text: "Hi", stats: null, ...x });
const sent = { at: 100, words: 120, flags: [], line: "" };
const sen = (word: string, status: string, note?: string) => ({ word, text: `A sentence with ${word}`, status, stats: {}, at: 1, note });

describe("what the bot should tell people", () => {
  it("a student sending writing tells the Supervisor (B1 and B2 keys)", () => {
    expect(workEvents("writing-u3", wr(), wr({ submitted: sent }), true)).toEqual([{ kind: "sent", what: "writing", level: "B1", unit: 3 }]);
    expect(workEvents("b2-writing-u12", null, wr({ submitted: sent }), true)).toEqual([{ kind: "sent", what: "writing", level: "B2", unit: 12 }]);
  });
  it("A1 and A2 work is announced with its level too", () => {
    expect(workEvents("a1-writing-u4", null, wr({ submitted: sent }), true)).toEqual([{ kind: "sent", what: "writing", level: "A1", unit: 4 }]);
    expect(workEvents("a2-words-u2", { sentences: [] }, { sentences: [sen("busy", "pending")] }, true)).toEqual([{ kind: "sent", what: "sentences", level: "A2", unit: 2 }]);
  });
  it("saving a draft or the same sent text again tells nobody", () => {
    expect(workEvents("writing-u3", wr(), wr({ text: "draft" }), true)).toEqual([]);
    expect(workEvents("writing-u3", wr({ submitted: sent }), wr({ submitted: sent }), true)).toEqual([]);
  });
  it("the Supervisor's verdict on writing tells the student, with the note", () => {
    expect(workEvents("writing-u3", wr({ submitted: sent }), wr({ submitted: sent, verdict: "redo", note: "More detail" }), false))
      .toEqual([{ kind: "checked", what: "writing", level: "B1", unit: 3, verdict: "redo", note: "More detail" }]);
    expect(workEvents("writing-u3", wr({ verdict: "ok" }), wr({ verdict: "ok" }), false)).toEqual([]);
  });
  it("the first sentence waiting to be checked tells the Supervisor once", () => {
    expect(workEvents("words-u2", { rounds: [], sentences: [] }, { rounds: [], sentences: [sen("adapt", "pending")] }, true))
      .toEqual([{ kind: "sent", what: "sentences", level: "B1", unit: 2 }]);
    expect(workEvents("words-u2", { rounds: [], sentences: [sen("adapt", "pending")] }, { rounds: [], sentences: [sen("adapt", "pending"), sen("trace", "pending")] }, true)).toEqual([]);
  });
  it("the Supervisor checking a sentence tells the student which word, and how it went", () => {
    expect(workEvents("words-u2", { sentences: [sen("adapt", "pending"), sen("trace", "pending")] }, { sentences: [sen("adapt", "redo", "Use past tense"), sen("trace", "pending")] }, false))
      .toEqual([{ kind: "checked", what: "sentence", level: "B1", unit: 2, word: "adapt", verdict: "redo", note: "Use past tense" }]);
  });
  it("other keys and broken values tell nobody", () => {
    expect(workEvents("progress", {}, { units: {} }, true)).toEqual([]);
    expect(workEvents("writing-u3", "junk", 42, true)).toEqual([]);
    expect(workEvents("words-u2", null, { sentences: "x" }, true)).toEqual([]);
  });
});
