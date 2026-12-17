import { describe, it, expect, beforeEach } from "vitest";
import { store } from "./store";

describe("store (the only place that persists data)", () => {
  beforeEach(() => localStorage.clear());
  it("returns the fallback when nothing is saved", () => expect(store.get("x", 5)).toBe(5));
  it("round-trips JSON under the qd: prefix", () => {
    store.set("p", { a: [1, 2] });
    expect(localStorage.getItem("qd:p")).toBe('{"a":[1,2]}');
    expect(store.get("p", null)).toEqual({ a: [1, 2] });
  });
  it("survives broken JSON by returning the fallback", () => {
    localStorage.setItem("qd:bad", "{oops");
    expect(store.get("bad", "fb")).toBe("fb");
  });
  it("remove deletes a key", () => { store.set("k", 1); store.remove("k"); expect(store.get("k", 0)).toBe(0); });
});
