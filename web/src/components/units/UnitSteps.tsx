"use client";
import { useLevel } from "@/lib/hooks";
import Link from "next/link";
import { Icon } from "../Icon";
import { missingStep, STEPS, STEP_NAME, STEP_NAME_UZ, type Progress, type StepId } from "@/lib/progress";
import { stepHref } from "@/lib/links";
import { GRAMMAR_TITLES, UNITS } from "@/data/content";

const ICON: Record<StepId, string> = { grammar: "book", words: "words", read: "read", listen: "ear", writing: "pen" };
const NOTE: Record<StepId, string> = { grammar: "Lesson + practice · 90% right on the first try", words: "Learn the words · quiz 9/10 · own sentences", read: "Read a text · all answers right", listen: "Listen in the app · all answers right", writing: "Your own text · typing is checked" };

export function UnitSteps({ unit, p, locked }: { unit: number; p: Progress; locked: boolean }) {
  const lv = useLevel();
  const firstOpen = missingStep(p, unit);
  return (
    <div className="stepline">
      {STEPS.map(s => {
        const r = p.units[unit]?.[s];
        const cls = r?.passed ? "d" : s === firstOpen ? "c" : "";
        const body = <>
          <span className="ic"><Icon name={ICON[s]} /></span>
          <span><b>{STEP_NAME[s]}{s === "grammar" ? `: ${GRAMMAR_TITLES[lv][unit - 1]}` : ""} <span className="uzt" style={{ fontWeight: 500, fontSize: 13 }}>· {STEP_NAME_UZ[s]}</span></b><small>{r ? `${r.passed ? "Passed" : "Not passed yet"} · ${r.score}/${r.total}${r.tries > 1 ? ` · try ${r.tries}` : ""}` : s === "words" ? `${UNITS[lv][unit - 1].words?.length ?? 0} words · quiz 9/10 · own sentences` : NOTE[s]}</small></span>
          <span aria-hidden="true">{r?.passed ? "✓" : locked ? "🔒" : "→"}</span>
        </>;
        return locked
          ? <div key={s} className={`step ${cls}`} aria-disabled="true">{body}</div>
          : <Link key={s} href={stepHref(lv, unit, s)} className={`step ${cls}`}>{body}</Link>;
      })}
    </div>
  );
}
