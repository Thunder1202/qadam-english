"use client";
import { lk, LEVEL_CODE } from "@/lib/level";
import { shortLesson, usesShortTest, uzOpenByDefault } from "@/lib/shortTest";
import Link from "next/link";
import { use, useEffect, useRef, useState } from "react";
import { Shell } from "@/components/Shell";
import { UnitGate } from "@/components/units/UnitGate";
import { BlockView } from "@/components/lesson/Blocks";
import { GlossaryCtx, Rich } from "@/components/lesson/Rich";
import { AllUzCtx } from "@/components/lesson/Uz";
import { lessonFor } from "@/data/content";
import { UNITS } from "@/data/content";
import { useCourse, useProgress, useUserValue, useLevel } from "@/lib/hooks";

function Lesson({ n }: { n: number }) {
  const lv = useLevel();
  const l = lessonFor(lv, n)!;
  const [allUz, setAllUz] = useState({ on: uzOpenByDefault(lv), n: 0 });
  const course = useCourse();
  const short = usesShortTest(lv, n, course.start);
  const [active, setActive] = useState(l.sections[0].id);
  const [seen, setSeen] = useUserValue<string[]>(lk(lv, `lesson-seen-u${n}`), []);
  const [pop, setPop] = useState<{ w: string; x: number; y: number } | null>(null);
  const [p] = useProgress(lv);
  const art = useRef<HTMLDivElement>(null);
  const seenRef = useRef(seen);
  seenRef.current = seen;

  useEffect(() => {
    const els = Array.from(art.current?.querySelectorAll<HTMLElement>(".sec") ?? []);
    const io = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) {
        const id = e.target.id.replace("sec-", "");
        setActive(id as typeof active);
        if (!seenRef.current.includes(id)) setSeen([...seenRef.current, id]);
      }
    }, { rootMargin: "-30% 0px -60% 0px" });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [setSeen]);

  useEffect(() => {
    if (!pop) return;
    const close = () => setPop(null);
    window.addEventListener("scroll", close, { once: true });
    window.addEventListener("keydown", close, { once: true });
    return () => { window.removeEventListener("scroll", close); window.removeEventListener("keydown", close); };
  }, [pop]);

  const go = (id: string) => document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const g = p.units[n]?.grammar;

  return (
    <GlossaryCtx.Provider value={{ words: l.glossary, show: (w, el) => { const r = el.getBoundingClientRect(); setPop({ w, x: r.left + window.scrollX, y: r.bottom + window.scrollY + 6 }); } }}>
      <AllUzCtx.Provider value={allUz}>
        <div className="lesson-hero">
          <div className="girih" />
          <div className="crumbs"><Link href={`/${lv}/${n}`} style={{ color: "inherit" }}>{LEVEL_CODE[lv]} · Unit {n}: {UNITS[lv][n - 1].title}</Link> · Grammar</div>
          <h1>{l.title[0]}</h1>
          <div className="uzname" lang="uz">{l.title[1]}</div>
          <p style={{ position: "relative", color: "#C9D3F2", maxWidth: 640, margin: "14px 0 0" }}><Rich text={l.summary[0]} /><br /><span lang="uz" style={{ color: "#8FE9E2" }}><Rich text={l.summary[1]} /></span></p>
          <div className="row">
            <span className="pill">{l.sections.length} parts · {(short ? shortLesson(l) : l).exercises.reduce((a, e) => a + e.questions.length, 0)} questions{short ? " (short test)" : ""}</span>
            <button type="button" className="switch" aria-pressed={allUz.on} onClick={() => setAllUz(a => ({ on: !a.on, n: a.n + 1 }))}>
              <span className="knob" />Show all Uzbek · Hammasini oʻzbekcha
            </button>
            {g && <span className="pill">{g.passed ? "✓ Practice passed" : "Practice started"}</span>}
          </div>
          {short && <p className="pill" style={{ position: "relative", marginTop: 12, whiteSpace: "normal" }}>You learned this in A1/A2 – read the summary if you like, then take the short test. · Buni A1/A2 da oʻrgangansiz – xohlasangiz xulosani oʻqing, keyin qisqa testni topshiring.</p>}
        </div>

        <div className="lesson">
          <nav className="rail" aria-label="Lesson parts">
            <div className="prog"><span>Lesson parts</span><span>{seen.length}/{l.sections.length}</span></div>
            <div className="bar"><i style={{ width: `${(seen.length / l.sections.length) * 100}%` }} /></div>
            <ol>{l.sections.map((s, i) => (
              <li key={s.id}><button type="button" className={`${active === s.id ? "on" : ""} ${seen.includes(s.id) ? "seen" : ""}`} onClick={() => go(s.id)} aria-current={active === s.id ? "true" : undefined}>
                <span className="no">{i + 1}</span>{s.title[0].replace(/^\d+\.\s*/, "").split(":")[0]}
              </button></li>))}
            </ol>
            <Link className="btn small" style={{ marginTop: 14, width: "100%" }} href={`/${lv}/${n}/practice`}>Go to practice →</Link>
          </nav>

          <div className="article" ref={art}>
            {l.sections.map((s, i) => (
              <section className="sec" id={`sec-${s.id}`} key={s.id}>
                <div className="sec-h"><span className="no star">{i + 1}</span><h2>{s.title[0].replace(/^\d+\.\s*/, "")}<span lang="uz">{s.title[1].replace(/^\d+\.\s*/, "")}</span></h2></div>
                {s.blocks.map((b, j) => <BlockView b={b} key={j} />)}
              </section>
            ))}
            <div className="go-practice">
              <div><h3>Now practise it</h3><p>{l.exercises.reduce((a, e) => a + e.questions.length, 0)} questions. Two tries for each. You pass with 90% right on the first try.</p>
                <p lang="uz" style={{ opacity: .8 }}>Har savolga ikki urinish. Birinchi urinishda 90% toʻgʻri boʻlsa, oʻtasiz.</p></div>
              <Link className="btn" href={`/${lv}/${n}/practice`} data-main-action>Start practice</Link>
            </div>
          </div>
        </div>

        {pop && <div className="pop" role="dialog" aria-label={`${pop.w}: ${l.glossary[pop.w]}`} style={{ left: Math.min(pop.x, (typeof window !== "undefined" ? window.innerWidth : 400) - 280), top: pop.y }} onClick={() => setPop(null)}>
          <b>{pop.w}</b><span className="u" lang="uz">{l.glossary[pop.w]}</span><small>Tap to close · Yopish uchun bosing</small>
        </div>}
      </AllUzCtx.Provider>
    </GlossaryCtx.Provider>
  );
}

export default function Page({ params }: { params: Promise<{ unit: string }> }) {
  const lv = useLevel();
  const n = Number(use(params).unit);
  return <Shell><UnitGate unit={n}>{lessonFor(lv, n) ? <Lesson n={n} /> : <p>No lesson yet.</p>}</UnitGate></Shell>;
}
