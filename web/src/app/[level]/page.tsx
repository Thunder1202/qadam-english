"use client";
import Link from "next/link";
import { Fragment, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Shell } from "@/components/Shell";
import { Icon } from "@/components/Icon";
import { LockBox } from "@/components/LockBox";
import { UnitSteps } from "@/components/units/UnitSteps";
import { useCourse, useProgress, useUser, useLevel } from "@/lib/hooks";
import { unitLock, unitDone, reviewLock, checkpointLock, checkpointName, checkpointResult, nextTodo, STEPS, REVIEW_AFTER } from "@/lib/progress";
import { UNITS, GRAMMAR_TITLES, openUnits, isSkipped } from "@/data/content";
import { LEVEL_CODE, LEVEL_NAME } from "@/lib/level";

function Map() {
  const lv = useLevel();
  const user = useUser();
  const sup = user?.role === "supervisor";
  const [p] = useProgress(lv);
  const course = useCourse();
  const open = openUnits(lv), lvLock = course.lock(lv), skipped = isSkipped(lv, course.start);
  const todo = nextTodo(p, open);
  const cur = todo.kind === "step" ? todo.unit : null;
  const [sel, setSel] = useState<number>(cur ?? 1);
  const done = Array.from({ length: open }, (_, i) => unitDone(p, i + 1)).filter(Boolean).length;
  const lock = (n: number) => (sup && n <= open ? null : lvLock ?? unitLock(p, n, open));
  const selUnit = UNITS[lv][sel - 1];
  const selLock = lock(sel);
  const lockedParam = Number(useSearchParams().get("locked") ?? NaN);
  const bounced = Number.isFinite(lockedParam) ? (lockedParam === 0 ? { en: "No such unit", uz: "Bunday unit yoʻq" } : lvLock ?? unitLock(p, lockedParam, open)) : null;

  return (
    <>
      {bounced && <LockBox lock={{ en: `Unit ${lockedParam || ""} is locked: ${bounced.en}`.replace("Unit  is locked: ", ""), uz: bounced.uz }} />}
      <div className="level-top">
        <div className="girih" />
        <div style={{ position: "relative" }}><span className="tag s">{lvLock && !sup ? "Locked" : "Open"}</span><h1>{LEVEL_CODE[lv]} {LEVEL_NAME[lv]}</h1>
          <p>18 units. Each opens only when every step of the one before is passed. A review test comes after every 3 units, and a checkpoint after every 6.</p>
          <p className="uzt" style={{ color: "#CBD5F5" }}>Har bir unit oldingi unitning hamma bosqichlari tugagandan keyin ochiladi.</p>
          {(lvLock || skipped || open < 18) && <p style={{ color: "#CBD5F5" }}>{lvLock ? `${lvLock.en}. · ${lvLock.uz}.` : skipped ? "Skipped: open for practice. · Oʻtkazib yuborilgan: mashq uchun ochiq." : ""}{open < 18 ? ` Units ${open + 1}–18 are coming soon. · ${open + 1}–18-unitlar tez orada.` : ""}</p>}</div>
        <div className="nums"><div><b>{done}/18</b>units done</div><div><b>{REVIEW_AFTER.filter((_, i) => p.reviews[i + 1]?.passed).length}/{REVIEW_AFTER.length}</b>review tests</div><div><b>90%</b>to pass</div></div>
      </div>
      <div className="level-body">
        <div>
          <div className="mosaic">
            {Array.from({ length: 6 }, (_, b) => {
              const rv = b + 1, cp = b % 2 === 1 ? (b + 1) / 2 : 0, cpDone = cp > 0 && !!checkpointResult(p, cp)?.passed;
              return <Fragment key={b}>
              <div className="band">
                {[0, 1, 2].map(k => {
                  const n = b * 3 + k + 1, u = UNITS[lv][n - 1], l = lock(n);
                  const st = unitDone(p, n) ? "done" : !l ? "cur" : "lock";
                  return (
                    <button key={n} type="button" className={`tile ${st} ${n === sel ? "sel" : ""}`} onClick={() => setSel(n)}
                      aria-label={`Unit ${n}: ${u.title}${st === "lock" ? ", locked" : st === "done" ? ", finished" : ", open"}`}>
                      {st === "done" && <span className="girih" />}
                      {st === "lock" && <span className="lk"><Icon name="lock" size={16} /></span>}
                      <span className="n">{n}</span><span className="t">{u.title}</span>
                      <span className="pips">{STEPS.map(s => <i key={s} className={p.units[n]?.[s]?.passed ? "d" : ""} />)}</span>
                    </button>
                  );
                })}
                {rv <= REVIEW_AFTER.length
                  ? <Link href={`/${lv}/review/${rv}`} className={`review ${p.reviews[rv]?.passed ? "passed" : ""}`} style={{ textDecoration: "none" }}>
                      <i className="star">{p.reviews[rv]?.passed ? "✓" : `R${rv}`}</i>{p.reviews[rv]?.passed ? `Review ${rv} passed` : reviewLock(p, rv) && !sup ? `Review ${rv} · locked` : `Review ${rv}`}
                    </Link>
                  : <span className="review"><i className="star">R</i>Soon</span>}
              </div>
              {cp > 0 && <Link href={cp === 1 ? `/${lv}/checkpoint` : `/${lv}/checkpoint/${cp}`} className={`review cp ${cpDone ? "passed" : ""}`} style={{ textDecoration: "none" }}>
                <i className="star">{cpDone ? "✓" : "★"}</i>{cpDone ? `${checkpointName(cp)} passed` : checkpointLock(p, cp) && !sup ? `${checkpointName(cp)} · locked` : checkpointName(cp)}
              </Link>}
              </Fragment>;
            })}
          </div>
          <div className="legend">
            <span><i style={{ background: "var(--firuza)" }} />Finished</span>
            <span><i style={{ background: "var(--saffron)" }} />Open</span>
            <span><i style={{ boxShadow: "inset 0 0 0 1.5px var(--line)" }} />Locked</span>
          </div>
        </div>
        <aside className="panel unit-panel">
          <span className="tag">Unit {sel} of 18</span>
          <h3>{selUnit.title}</h3>
          <p className="muted" style={{ margin: 0 }}>Grammar: {GRAMMAR_TITLES[lv][sel - 1]}</p>
          {selLock ? <div style={{ marginTop: 16 }}><LockBox lock={selLock} /></div> : <UnitSteps unit={sel} p={p} locked={false} />}
          {!selLock && <p className="muted" style={{ fontSize: 13.5, margin: "14px 0 0" }}>All four steps are open. Do Grammar first: the other steps use it.</p>}
        </aside>
      </div>
    </>
  );
}

export default function Page() { return <Shell><Suspense><Map /></Suspense></Shell>; }
