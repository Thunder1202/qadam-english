"use client";
import Link from "next/link";
import { use } from "react";
import { Shell } from "@/components/Shell";
import { UnitGate } from "@/components/units/UnitGate";
import { UnitSteps } from "@/components/units/UnitSteps";
import { useProgress, useLevel } from "@/lib/hooks";
import { UNITS } from "@/data/content";
import { GRAMMAR_TITLES } from "@/data/content";
import { LEVEL_CODE } from "@/lib/level";

function Unit({ n }: { n: number }) {
  const lv = useLevel();
  const [p] = useProgress(lv);
  const u = UNITS[lv][n - 1];
  return (
    <>
      <Link className="back-link" href={`/${lv}`}>← {LEVEL_CODE[lv]} units</Link>
      <div className="level-top" style={{ background: "var(--deep)" }}>
        <div className="girih" />
        <div style={{ position: "relative" }}><span className="tag s">Unit {n} of 18</span><h1>{u.title}</h1><p>Grammar: {GRAMMAR_TITLES[lv][n - 1]} · Listening: “{u.listen?.title}”</p></div>
      </div>
      <div className="panel" style={{ marginTop: 18, maxWidth: 760 }}>
        <h2 style={{ fontSize: 22 }}>Five steps · Besh bosqich</h2>
        <p className="muted" style={{ margin: "6px 0 0" }}>Do Grammar first: the other steps use it. The next unit opens when all five are passed.</p>
        <UnitSteps unit={n} p={p} locked={false} />
      </div>
    </>
  );
}

export default function Page({ params }: { params: Promise<{ unit: string }> }) {
  const n = Number(use(params).unit);
  return <Shell><UnitGate unit={n}><Unit n={n} /></UnitGate></Shell>;
}
