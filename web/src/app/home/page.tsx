"use client";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { MyCode } from "@/components/MyCode";
import { useCourse, useUser, useUserValue } from "@/lib/hooks";
import { PLACEMENT_KEY, type SavedPlacement } from "@/lib/placement";
import { nextTodo, unitDone, STEPS, STEP_NAME, type Progress, checkpointName, checkpointUnits } from "@/lib/progress";
import { todoHref } from "@/lib/links";
import { UNITS, GRAMMAR_TITLES, levelState, openUnits } from "@/data/content";
import { LEVELS } from "@/data/levels";
import { LEVEL_CODE, LEVEL_IDS, type LevelId } from "@/lib/level";

const DAY = 86_400_000;
const dayKey = (t: number) => new Date(t).toDateString();

function activityDays(...ps: Progress[]): Set<string> {
  const s = new Set<string>();
  for (const p of ps) addDays(s, p);
  return s;
}
function addDays(s: Set<string>, p: Progress) {
  for (const u of Object.values(p.units)) for (const r of Object.values(u)) if (r) s.add(dayKey(r.at));
  for (const r of Object.values(p.reviews)) s.add(dayKey(r.at));
}

function Home() {
  const user = useUser();
  const course = useCourse();
  const [test, , testReady] = useUserValue<SavedPlacement | null>(PLACEMENT_KEY, null);
  const lv = course.current, p = course.all[lv], open = openUnits(lv), code = LEVEL_CODE[lv];
  const todo = nextTodo(p, open);
  const days = activityDays(...LEVEL_IDS.map(id => course.all[id]));
  const isNew = course.ready && testReady && !course.chosen && !test && days.size === 0; // nobody has chosen this student's level yet
  const week = Array.from({ length: 7 }, (_, i) => new Date(Date.now() - (6 - i) * DAY));
  let streak = 0;
  for (let i = 0; ; i++) { if (days.has(dayKey(Date.now() - i * DAY))) streak++; else if (i > 0) break; if (i > 365) break; }
  const doneIn = (q: Progress) => Array.from({ length: 18 }, (_, i) => unitDone(q, i + 1)).filter(Boolean).length;
  const done = doneIn(p);
  const cur = todo.kind === "step" ? todo.unit : null;
  const curUnit = cur ? UNITS[lv][cur - 1] : null;
  const doneText = open < 18
    ? `${code} units ${open + 1}–18 are coming soon. · ${code} unitlari tez orada.`
    : `You finished ${code}! Well done. · ${code} tugadi! Barakalla.`;
  const grammarFirst = Object.values(p.units).map(u => u.grammar).filter(Boolean);

  return (
    <>
      {isNew && <div className="panel" style={{ marginBottom: 18 }}>
        <h2 style={{ fontSize: 22, marginBottom: 6 }}>New here? Find your level first</h2>
        <p style={{ margin: "0 0 8px" }}>You are on B1 now, and that is hard for a beginner. Take the 15-minute level test. Then your Supervisor chooses the right level for you.</p>
        <p lang="uz" className="uzt" style={{ margin: "0 0 14px" }}>Avval darajangizni aniqlang. Hozir siz B1 darajasidasiz, bu yangi boshlovchi uchun qiyin. 15 daqiqalik testni topshiring, keyin Nazoratchingiz sizga mos darajani tanlaydi.</p>
        <Link className="btn ghost" href="/placement">Level test · Daraja testi</Link>
      </div>}
      <div className="hero">
        <div className="girih" />
        <h1 style={{ position: "relative" }}>Salom, {user?.name}.
          <small>{streak > 1 ? `${streak} days in a row. ` : ""}{todo.kind === "step" ? `Today: ${STEP_NAME[todo.step]} in Unit ${todo.unit}.` : todo.kind === "review" ? `Today: Review test ${todo.n}.` : todo.kind === "checkpoint" ? `Today: the ${checkpointName(todo.n)}.` : "You finished everything that is open. Great work!"}</small>
        </h1>
        <div className="continue">
          {curUnit && todo.kind === "step" ? <>
            <div className="where">{code}, Unit {cur}: {curUnit.title}</div>
            <h3>{STEP_NAME[todo.step]}{todo.step === "grammar" ? `: ${GRAMMAR_TITLES[lv][cur! - 1]}` : ""}</h3>
            <div className="steps4">{STEPS.map(s => <span key={s} className={p.units[cur!]?.[s]?.passed ? "d" : s === todo.step ? "c" : ""}>{STEP_NAME[s]}{p.units[cur!]?.[s]?.passed ? " ✓" : ""}</span>)}</div>
          </> : <>
            <div className="where">{code}</div>
            <h3>{todo.kind === "review" ? `Review test ${todo.n}` : todo.kind === "checkpoint" ? checkpointName(todo.n) : "All done for now"}</h3>
            <p className="muted" style={{ margin: "6px 0 14px", fontSize: 14.5 }}>{todo.kind === "review" ? "Words and grammar from the last 3 units. 90% to pass." : todo.kind === "checkpoint" ? `Everything from units ${checkpointUnits(todo.n)[0]}–${checkpointUnits(todo.n)[5]}, by topic.` : doneText}</p>
          </>}
          {todo.kind !== "done" && <Link className="btn saffron" style={{ width: "100%" }} href={todoHref(todo, lv)} data-main-action>Continue · Davom etish</Link>}
        </div>
      </div>

      <div className="home-grid">
        <div className="panel streak">
          <div className="head-row" style={{ margin: 0 }}><h2 style={{ fontSize: 22 }}>Streak</h2><span className="tag s">{streak} {streak === 1 ? "day" : "days"}</span></div>
          <div className="week">
            {week.map((d, i) => <div key={i} className={i === 6 ? (days.has(dayKey(+d)) ? "t" : "") : days.has(dayKey(+d)) ? "y" : ""}><i className="star" />{i === 6 ? "Today" : d.toLocaleDateString("en-GB", { weekday: "short" })}</div>)}
          </div>
          <p className="muted" style={{ margin: "14px 0 0", fontSize: 14.5 }}>One step today keeps the streak going. · Bugun bir qadam.</p>
        </div>
        <div className="panel">
          <h2 style={{ fontSize: 22 }}>Your results</h2>
          <div className="stat-list">
            <div><span className="muted">Units finished</span><b>{done}</b></div>
            <div><span className="muted">Grammar, right on the first try</span><b>{grammarFirst.length ? Math.round(grammarFirst.reduce((a, r) => a + (r!.score / r!.total) * 100, 0) / grammarFirst.length) + "%" : "–"}</b></div>
            <div><span className="muted">Writing tasks passed</span><b>{Object.values(p.units).filter(u => u.writing?.passed).length}</b></div>
          </div>
        </div>
        <div className="panel">
          <div className="head-row" style={{ margin: "0 0 12px" }}><h2 style={{ fontSize: 22 }}>{code} progress</h2><span className="tag f">{done} of 18 units</span></div>
          <div className="bar" style={{ height: 14 }}><i style={{ width: `${(done / 18) * 100}%` }} /></div>
          <p className="muted" style={{ fontSize: 14.5, margin: "12px 0 16px" }}>A review test comes after every 3 units and a checkpoint after every 6. You need 90% to pass each step.</p>
          <Link className="btn ghost small" href={`/${lv}`}>See all units</Link>
        </div>
      </div>

      <div className="panel stairs-wrap">
        <div className="head-row"><div><h2>Your levels</h2><p className="muted" style={{ margin: "4px 0 0" }}>{`Each level is one step up. You are on ${code} now. · Har bir daraja bir qadam yuqori. Hozir ${code} darajasidasiz.`}</p></div></div>
        <div className="stairs">
          {LEVELS.map((l, i) => {
            const id = l.code.toLowerCase() as LevelId, here = l.code === code;
            const st = l.status === "soon" ? "soon" : levelState(id, course.start, course.all), isOpen = st !== "soon" && st !== "locked";
            const fill = l.status === "soon" ? 0 : doneIn(course.all[id]);
            const label = st === "soon" ? "Coming soon" : st === "locked" ? course.lock(id)!.en.replace("Finish ", "Opens after ").replace(" first", "") : st === "done" ? "Finished" : st === "skipped" ? "Skipped" : l.name;
            const body = <>{here && <span className="pin">You are here</span>}<b>{l.code}</b><small>{label}</small>{isOpen && <span className="fill"><i style={{ width: `${(fill / 18) * 100}%` }} /></span>}</>;
            const style = { height: 110 + i * 24, ["--indent" as string]: `${i * 2}%` } as React.CSSProperties;
            return here ? <Link key={l.code} href={`/${lv}`} className="stair here" style={style}>{body}</Link> : <div key={l.code} className={`stair ${isOpen ? "open" : ""}`} style={style}>{body}</div>;
          })}
        </div>
      </div>
    </>
  );
}

export default function Page() { return <Shell role="student"><Home /><MyCode /></Shell>; }
