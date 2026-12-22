"use client";
import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { isLevelId, lk, START_KEY, type LevelId } from "./level";
import { store } from "./store";
import { currentUser, userKey } from "./session";
import { emptyProgress, type Lock, type Progress } from "./progress";
import { currentLevel, levelLock, startLevel, type AllProgress } from "@/data/content";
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

/** A student's whole course: starting level, every level's progress, the level they're on now, and each level's lock.
    For the Supervisor, pass the student's code. */
export function useCourse(forCode?: string): { start: LevelId; chosen: boolean; all: AllProgress; current: LevelId; lock: (lv: LevelId) => Lock; ready: boolean } {
  const [raw, , r0] = useUserValue<string | null>(START_KEY, null, forCode);
  const [a1, , r1] = useProgress("a1", forCode);
  const [a2, , r2] = useProgress("a2", forCode);
  const [b1, , r3] = useProgress("b1", forCode);
  const [b2, , r4] = useProgress("b2", forCode);
  const [c1, , r5] = useProgress("c1", forCode);
  const start = startLevel(raw);
  const all: AllProgress = { a1, a2, b1, b2, c1 };
  return { start, chosen: isLevelId(raw), all, current: currentLevel(start, all), lock: lv => levelLock(lv, start, all), ready: r0 && r1 && r2 && r3 && r4 && r5 };
}

/** The level of the page being shown: /a1/ … /b2/ by address; pages outside a level count as B1. */
export function useLevel(): LevelId {
  const p = useParams<{ level?: string }>();
  return isLevelId(p?.level) ? p.level : "b1";
}

export { userKey };
