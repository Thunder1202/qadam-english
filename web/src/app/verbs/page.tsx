"use client";
import { useMemo, useState } from "react";
import { Shell } from "@/components/Shell";
import { Runner } from "@/components/practice/Runner";
import { Say } from "@/components/lesson/Uz";
import { VERBS, GROUPS, type Group } from "@/data/verbs";
import { useUserValue } from "@/lib/hooks";
import { verbDrill, pickDrillVerbs, type Ask } from "@/lib/verbs";
import { firstTryScore } from "@/lib/practice";
import type { Attempt } from "@/lib/types";

type Hide = "none" | "v2" | "v3" | "both";

function Drill({ learned, setLearned }: { learned: string[]; setLearned: (l: string[]) => void }) {
  const [ask, setAsk] = useState<Ask>("v2");
  const [round, setRound] = useState(0);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{ right: number; total: number; newly: string[] } | null>(null);
  const verbs = useMemo(() => pickDrillVerbs(VERBS, learned, 10, round), [learned, round]);
  const exercises = useMemo(() => [{ id: `verbs-${ask}-${round}`, title: ["Irregular verbs", "Notoʻgʻri feʼllar"] as [string, string], instr: [ask === "v2" ? "Write the V2 (past simple)." : ask === "v3" ? "Write the V3 (past participle)." : "Write V2 and V3, with a space or comma between.", ask === "v2" ? "V2 shaklini yozing." : ask === "v3" ? "V3 shaklini yozing." : "V2 va V3 ni yozing."] as [string, string], questions: verbDrill(verbs, ask) }], [verbs, ask, round]);

  if (!running) return (
    <div className="panel">
      {result && <p className="fb ok" role="status" style={{ marginTop: 0 }}><b>{result.right}/{result.total} right on the first try.</b> {result.newly.length ? `New verbs learned: ${result.newly.join(", ")}.` : ""}</p>}
      <h3 style={{ marginBottom: 6 }}>Drill · Mashq</h3>
      <p className="muted" style={{ marginTop: 0 }}>10 verbs, two tries each. A verb counts as learned when you get it right on the first try. · Birinchi urinishda toʻgʻri yozsangiz, feʼl “oʻrganilgan” boʻladi.</p>
      <div className="exnav" role="radiogroup" aria-label="What to ask">
        {(["v2", "v3", "both"] as Ask[]).map(a => <button key={a} type="button" role="radio" aria-checked={ask === a} className={ask === a ? "on" : ""} onClick={() => setAsk(a)}>{a === "both" ? "V2 + V3" : a.toUpperCase()}</button>)}
      </div>
      <button className="btn" type="button" onClick={() => { setResult(null); setRound(r => r + 1); setRunning(true); }} data-main-action>Start 10 verbs</button>
    </div>
  );
  return <Runner key={exercises[0].id} exercises={exercises} saved={[]} onSave={() => {}} label="Irregular verbs"
    onFinish={s => {
      const first = Object.values(s.scored).filter((a: Attempt) => a.result === "first").map(a => a.qid.replace(/^verb-\w+-/, ""));
      const newly = first.filter(v => !learned.includes(v));
      setLearned([...learned, ...newly]);
      const sc = firstTryScore(s);
      setResult({ right: sc.right, total: sc.total, newly });
      setRunning(false);
    }} />;
}

function Verbs() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<Group | "all">("all");
  const [hide, setHide] = useState<Hide>("none");
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const [learned, setLearned] = useUserValue<string[]>("verbs-learned", []);
  const q = query.trim().toLowerCase();
  const list = VERBS.filter(v => (group === "all" || v.group === group) && (!q || [v.v1, v.v2, v.v3, v.uz].some(x => x.toLowerCase().includes(q))));
  const cell = (v: typeof VERBS[number], col: "v2" | "v3") => {
    const hidden = (hide === col || hide === "both") && !shown[v.v1 + col];
    return hidden ? <button type="button" className="reveal" onClick={() => setShown({ ...shown, [v.v1 + col]: true })} aria-label={`Show ${col.toUpperCase()} of ${v.v1}`}>?</button> : <span className="s">{v[col]}</span>;
  };

  return (
    <>
      <div className="lesson-hero">
        <div className="girih" />
        <div className="crumbs">All levels · Reference</div>
        <h1>V1 · V2 · V3</h1>
        <div className="uzname">Notoʻgʻri feʼllar · {VERBS.length} ta</div>
        <div className="row"><span className="pill">Learned: {learned.length} / {VERBS.length}</span></div>
      </div>

      <div className="article" style={{ maxWidth: 860 }}>
        <section className="sec">
          <div className="sec-h"><span className="no star">1</span><h2>What are V1, V2 and V3?<span>V1, V2, V3 nima?</span></h2></div>
          <Say en="Every English verb has **three forms**. **V1** is the base form you find in a dictionary: *go*. **V2** is the past simple: *Yesterday I **went** home.* **V3** is the past participle: you use it after *have* (*I have **gone***) and in the passive. You will learn V3 in later lessons, but learn it now together with V2." uz="Har bir inglizcha feʼlning **uchta shakli** bor. **V1** – lugʻatdagi asosiy shakl: *go*. **V2** – oʻtgan oddiy zamon: *Yesterday I went home.* (Kecha uyga ketdim.) **V3** – *have* dan keyin (*I have gone*) va majhul nisbatda ishlatiladi. V3 ni keyingi darslarda oʻrganasiz, lekin hozir V2 bilan birga yodlang." />
          <Say en="Most verbs are **regular**: V2 and V3 just add **-ed** (*play – played – played*). The verbs on this page are **irregular**: you have to learn them by heart. The good news: they fall into four groups." uz="Koʻp feʼllar **toʻgʻri**: V2 va V3 ga shunchaki **-ed** qoʻshiladi (*play – played – played*). Bu sahifadagi feʼllar **notoʻgʻri**: ularni yodlash kerak. Yaxshi tomoni: ular toʻrt guruhga boʻlinadi." />
          <div className="diff">{(Object.keys(GROUPS) as Group[]).map(g => (
            <div className="d" key={g}><span className="form-ic f-q" style={{ fontSize: 15 }}>{g}</span><div><b>{GROUPS[g].en}</b> <span className="uzt">· {GROUPS[g].uz}</span><p style={{ margin: "4px 0 0" }}><i>{GROUPS[g].example}</i> · {VERBS.filter(v => v.group === g).length} verbs</p></div></div>))}
          </div>
          <div className="callout"><h4>How to learn them · Qanday yodlash kerak</h4><Say en="Learn **10 verbs a day**, one group at a time. Say all three forms out loud: *go – went – gone*. Then do the drill below. A verb is learned when you get it right on the **first try**." uz="Kuniga **10 ta feʼl** oʻrganing, bir guruhdan boshlang. Uchala shaklni ovoz chiqarib ayting: *go – went – gone*. Keyin pastdagi mashqni bajaring. Birinchi urinishda toʻgʻri yozsangiz, feʼl oʻrganilgan hisoblanadi." /></div>
        </section>

        <section className="sec">
          <div className="sec-h"><span className="no star">2</span><h2>Practise<span>Mashq qiling</span></h2></div>
          <Drill learned={learned} setLearned={setLearned} />
        </section>

        <section className="sec">
          <div className="sec-h"><span className="no star">3</span><h2>All {VERBS.length} verbs<span>Barcha feʼllar</span></h2></div>
          <div className="verb-tools">
            <input className="ans" type="search" placeholder="Search in English or Uzbek · Qidirish" aria-label="Search verbs" value={query} onChange={e => setQuery(e.target.value)} />
            <div className="exnav" role="group" aria-label="Group">
              {(["all", "AAA", "ABA", "ABB", "ABC"] as const).map(g => <button key={g} type="button" aria-pressed={group === g} className={group === g ? "on" : ""} onClick={() => setGroup(g)}>{g === "all" ? "All" : g}</button>)}
            </div>
            <label className="muted" style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 600 }}>Cards mode: hide
              <select value={hide} onChange={e => { setHide(e.target.value as Hide); setShown({}); }} className="code" style={{ fontSize: 15, padding: "6px 10px", width: "auto", letterSpacing: 0 }}>
                <option value="none">nothing</option><option value="v2">V2</option><option value="v3">V3</option><option value="both">V2 and V3</option>
              </select></label>
          </div>
          <div className="tbl-wrap">
            <table className="verbs">
              <thead><tr><th>V1</th><th>V2</th><th>V3</th><th>Oʻzbekcha</th><th aria-label="Learned" /></tr></thead>
              <tbody>{list.map(v => <tr key={v.v1}><td><span className="s">{v.v1}</span></td><td>{cell(v, "v2")}</td><td>{cell(v, "v3")}</td><td lang="uz">{v.uz}</td><td>{learned.includes(v.v1) ? "✓" : ""}</td></tr>)}</tbody>
            </table>
            {!list.length && <p className="muted" style={{ padding: 16 }}>No verbs found. · Feʼl topilmadi.</p>}
          </div>
        </section>
      </div>
    </>
  );
}

export default function Page() { return <Shell><Verbs /></Shell>; }
