"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useLevel, useProgress, useUser } from "@/lib/hooks";
import { unitLock } from "@/lib/progress";
import { levelLock, openUnits } from "@/data/content";

/** Students can't open a locked unit by typing its address: they go back to the map, which says why. */
export function UnitGate({ unit, children }: { unit: number; children: React.ReactNode }) {
  const lv = useLevel();
  const user = useUser();
  const [p, , ready] = useProgress(lv);
  const [b1, , b1Ready] = useProgress("b1");
  const router = useRouter();
  const sup = user?.role === "supervisor";
  const open = openUnits(lv);
  const bad = !Number.isInteger(unit) || unit < 1 || unit > 18;
  const lock = bad ? { en: "No such unit", uz: "Bunday unit yoʻq" } : sup && unit <= open ? null : levelLock(lv, b1) ?? unitLock(p, unit, open);
  const loaded = ready && b1Ready;
  const locked = !!lock;
  useEffect(() => { if (loaded && locked) router.replace(`/${lv}?locked=${bad ? 0 : unit}`); }, [loaded, locked, unit, bad, router, lv]);
  if (!loaded || lock) return <div aria-busy="true" />;
  return <>{children}</>;
}
