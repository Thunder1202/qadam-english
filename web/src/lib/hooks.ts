"use client";
import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { isLevelId, lk, type LevelId } from "./level";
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

/** A level's progress (B1 unless told otherwise), for the signed-in student or a given student code. */
export function useProgress(lv: LevelId = "b1", forCode?: string) {
  return useUserValue<Progress>(lk(lv, "progress"), emptyProgress(), forCode);
}

/** The level of the page being shown: /b2/… is B2; everything else counts as B1. */
export function useLevel(): LevelId {
  const p = useParams<{ level?: string }>();
  return isLevelId(p?.level) ? p.level : "b1";
}

export { userKey };
