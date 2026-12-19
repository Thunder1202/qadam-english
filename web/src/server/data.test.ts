import { describe, it, expect } from "vitest";
import { mayWriteKey } from "./data";

describe("who may write which saved value", () => {
  it("a student can't set their own starting level", () => {
    expect(mayWriteKey({ id: 5, role: "student" }, 5, "level-start")).toBe(false);
  });
  it("a Supervisor can set a student's starting level", () => {
    expect(mayWriteKey({ id: 1, role: "supervisor" }, 5, "level-start")).toBe(true);
  });
  it("a student still saves their own work", () => {
    expect(mayWriteKey({ id: 5, role: "student" }, 5, "progress")).toBe(true);
    expect(mayWriteKey({ id: 5, role: "student" }, 5, "placement")).toBe(true);
  });
});
