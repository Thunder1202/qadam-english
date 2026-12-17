"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useProgress, useUser } from "@/lib/hooks";
import { unitLock, OPEN_UNITS } from "@/lib/progress";

/** Students can't open a locked unit by typing its address: they go back to the map, which says why. */
export function UnitGate({ unit, children }: { unit: number; children: React.ReactNode }) {
  const user = useUser();
  const [p, , ready] = useProgress();
  const router = useRouter();
  const sup = user?.role === "supervisor";
  const bad = !Number.isInteger(unit) || unit < 1 || unit > 18;
  const lock = bad ? { en: "No such unit", uz: "Bunday unit yoʻq" } : sup && unit <= OPEN_UNITS ? null : unitLock(p, unit);
  useEffect(() => { if (ready && lock) router.replace(`/b1?locked=${bad ? 0 : unit}`); }, [ready, lock, unit, bad, router]);
  if (!ready || lock) return <div aria-busy="true" />;
  return <>{children}</>;
}
