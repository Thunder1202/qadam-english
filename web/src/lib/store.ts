/* The only place that persists data. Demo stage: the browser's localStorage.
   When the real backend arrives, this module is swapped for server calls. */
const P = "qd:";
const mem = new Map<string, string>(); // fallback when localStorage is blocked

function raw(): Pick<Storage, "getItem" | "setItem" | "removeItem"> {
  try { localStorage.setItem(P + "_t", "1"); localStorage.removeItem(P + "_t"); return localStorage; }
  catch { return { getItem: k => mem.get(k) ?? null, setItem: (k, v) => void mem.set(k, v), removeItem: k => void mem.delete(k) }; }
}

export const store = {
  get<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;
    const v = raw().getItem(P + key);
    if (v == null) return fallback;
    try { return JSON.parse(v) as T; } catch { return fallback; }
  },
  set(key: string, value: unknown): void {
    if (typeof window === "undefined") return;
    raw().setItem(P + key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("qd-store", { detail: key }));
  },
  remove(key: string): void {
    if (typeof window === "undefined") return;
    raw().removeItem(P + key);
    window.dispatchEvent(new CustomEvent("qd-store", { detail: key }));
  },
};
