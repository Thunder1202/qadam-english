import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { parseKey, queuePush, pull, flushAll, pending, _setLive } from "./sync";

const calls: { method: string; url: string; body?: unknown }[] = [];
let failPut = false;
beforeEach(() => {
  localStorage.clear(); calls.length = 0; failPut = false; _setLive(true);
  vi.useFakeTimers();
  vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => {
    const method = init?.method ?? "GET";
    calls.push({ method, url, body: init?.body ? JSON.parse(String(init.body)) : undefined });
    if (method === "PUT") return new Response(failPut ? "no" : "{}", { status: failPut ? 503 : 200 });
    return Response.json({ progress: { units: { 1: {} } }, "grammar-u1": [{ qid: "a" }], gone: null });
  }));
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("online sync", () => {
  it("only per-person keys sync: P12:progress yes; user, theme no", () => {
    expect(parseKey("P12:progress")).toEqual({ id: 12, key: "progress" });
    expect(parseKey("P12:checked-P30")).toEqual({ id: 12, key: "checked-P30" });
    expect(parseKey("user")).toBeNull();
    expect(parseKey("QD-AZIZ:progress")).toBeNull();
  });

  it("a save is sent once, shortly after, with the latest value", async () => {
    localStorage.setItem("qd:P12:progress", JSON.stringify({ v: 1 }));
    queuePush("P12:progress");
    localStorage.setItem("qd:P12:progress", JSON.stringify({ v: 2 }));
    queuePush("P12:progress");
    await vi.advanceTimersByTimeAsync(1000);
    expect(calls).toEqual([{ method: "PUT", url: "/api/data", body: { for: 12, key: "progress", value: { v: 2 } } }]);
    expect(pending()).toEqual([]);
  });

  it("a removed key is sent as null", async () => {
    queuePush("P12:grammar-u1");
    await vi.advanceTimersByTimeAsync(1000);
    expect(calls[0].body).toEqual({ for: 12, key: "grammar-u1", value: null });
  });

  it("offline: a failed save stays waiting and is sent again later", async () => {
    failPut = true;
    localStorage.setItem("qd:P12:progress", "1");
    queuePush("P12:progress");
    await vi.advanceTimersByTimeAsync(1000);
    expect(pending()).toEqual(["P12:progress"]);
    failPut = false;
    await flushAll();
    expect(pending()).toEqual([]);
    expect(calls.filter(c => c.method === "PUT")).toHaveLength(2);
  });

  it("pull fills this phone from the server, but never overwrites a save that is still waiting", async () => {
    failPut = true;
    localStorage.setItem("qd:P12:grammar-u1", JSON.stringify([{ qid: "mine" }]));
    localStorage.setItem("qd:P12:gone", "5");
    queuePush("P12:grammar-u1");
    await vi.advanceTimersByTimeAsync(1000);
    await pull(12);
    expect(JSON.parse(localStorage.getItem("qd:P12:progress")!)).toEqual({ units: { 1: {} } });
    expect(JSON.parse(localStorage.getItem("qd:P12:grammar-u1")!)).toEqual([{ qid: "mine" }]);
    expect(localStorage.getItem("qd:P12:gone")).toBeNull();
    expect(calls.find(c => c.method === "GET")?.url).toBe("/api/data?for=12");
  });

  it("demo mode sends nothing", async () => {
    _setLive(false);
    queuePush("P12:progress");
    await vi.advanceTimersByTimeAsync(1000);
    expect(calls).toEqual([]);
  });
});
