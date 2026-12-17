"use client";
import { useCallback, useEffect, useState } from "react";
import { store } from "./store";
import { currentUser, userKey } from "./session";
import { emptyProgress, type Progress } from "./progress";
import type { DemoUser } from "@/data/demo";

/** Re-render when the store changes (this tab or another). */
export function useStoreTick(): number {
  const [n, setN] = useState(0);
  useEffect(() => {
    const f = () => setN(x => x + 1);
    window.addEventListener("qd-store", f);
    window.addEventListener("storage", f);
    return () => { window.removeEventListener("qd-store", f); window.removeEventListener("storage", f); };
  }, []);
  return n;
}

/** undefined while loading (server render), null when signed out. */
export function useUser(): DemoUser | null | undefined {
  const tick = useStoreTick();
  const [u, setU] = useState<DemoUser | null | undefined>(undefined);
  useEffect(() => setU(currentUser()), [tick]);
  return u;
}

/** A value stored for the signed-in student (or for a given student code, for the Supervisor). */
export function useUserValue<T>(key: string, fallback: T, forCode?: string): [T, (v: T) => void, boolean] {
  const user = useUser();
  const tick = useStoreTick();
  const code = forCode ?? user?.code;
  const k = code ? `${code}:${key}` : null;
  const [v, setV] = useState<T>(fallback);
  const [ready, setReady] = useState(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (k) { setV(store.get(k, fallback)); setReady(true); } }, [k, tick]);
  const save = useCallback((nv: T) => { if (k) store.set(k, nv); setV(nv); }, [k]);
  return [v, save, ready];
}

export function useProgress(forCode?: string) {
  return useUserValue<Progress>("progress", emptyProgress(), forCode);
}

export { userKey };
