"use client";
import { useId } from "react";
import type { Block, FormRow } from "@/lib/types";
import { Rich } from "./Rich";
import { Say, UzButton, useUzToggle } from "./Uz";

const FORM: Record<FormRow["form"], { cls: string; label: string; uz: string }> = {
  "+": { cls: "f-pos", label: "Positive", uz: "Darak" },
  "-": { cls: "f-neg", label: "Negative", uz: "Inkor" },
  "?": { cls: "f-q", label: "Question", uz: "Soʻroq" },
};
const NOTE = { tip: { cls: "", h: "Tip", uz: "Maslahat" }, warn: { cls: "trap", h: "Careful!", uz: "Ehtiyot boʻling!" }, rule: { cls: "", h: "Rule", uz: "Qoida" } };

function Example({ b }: { b: Extract<Block, { t: "example" }> }) {
  const [open, toggle] = useUzToggle();
  const id = useId();
  return (
    <div className="ex">
      <div className="s"><span><Rich text={b.en} /></span><UzButton open={open} toggle={toggle} id={id} /></div>
      <div className="why"><b>Why: </b><Rich text={b.why[0]} gloss /></div>
      <div className={`uz ${open ? "show" : ""}`} id={id} lang="uz"><span className="tr">{b.uz}</span><p><Rich text={b.why[1]} /></p></div>
    </div>
  );
}

function Formula({ b }: { b: Extract<Block, { t: "formula" }> }) {
  const [open, toggle] = useUzToggle();
  const id = useId();
  const hasUz = b.rows.some(r => r.uz);
  return (
    <div className="tbl-wrap">
      {(b.title || hasUz) && <div style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "12px 14px 0" }}>
        <b>{b.title ? <>{b.title[0]}<span className="uzt" style={{ fontWeight: 500 }}> · {b.title[1]}</span></> : "Formula"}</b>
        {hasUz && <UzButton open={open} toggle={toggle} id={id} />}
      </div>}
      <table id={id}>
        <thead><tr><th style={{ width: 52 }} /><th>Formula</th><th>Example</th></tr></thead>
        <tbody>{b.rows.map((r, i) => (
          <tr key={i}>
            <td><span className={`form-ic ${FORM[r.form].cls}`} aria-label={`${FORM[r.form].label} · ${FORM[r.form].uz}`}>{r.form === "-" ? "−" : r.form}</span></td>
            <td className="fm"><Rich text={r.formula} /></td>
            <td><span className="s"><Rich text={r.example} /></span>{r.uz && open && <span className="uzline" lang="uz">{r.uz}</span>}</td>
          </tr>))}
        </tbody>
      </table>
    </div>
  );
}

function Table({ b }: { b: Extract<Block, { t: "table" }> }) {
  return (
    <div className="tbl-wrap">
      {b.caption && <div style={{ padding: "12px 14px 0" }}><b>{b.caption[0]}</b><span className="uzt"> · {b.caption[1]}</span></div>}
      <table>
        <thead><tr>{b.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Rich text={c} /></td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function Steps({ b }: { b: Extract<Block, { t: "steps" }> }) {
  const [open, toggle] = useUzToggle();
  const id = useId();
  return (
    <div className="callout" style={{ background: "var(--surface)", borderColor: "var(--line)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}><h4>{b.title[0]}</h4><UzButton open={open} toggle={toggle} id={id} /></div>
      <ol style={{ margin: "6px 0 0", paddingLeft: 22, display: "grid", gap: 6, fontSize: 16.5 }}>{b.en.map((s, i) => <li key={i}><Rich text={s} gloss /></li>)}</ol>
      <div className={`uz ${open ? "show" : ""}`} id={id} lang="uz"><b>{b.title[1]}</b><ol style={{ margin: "6px 0 0", paddingLeft: 22 }}>{b.uz.map((s, i) => <li key={i}><Rich text={s} /></li>)}</ol></div>
    </div>
  );
}

function Diff({ b }: { b: Extract<Block, { t: "diff" }> }) {
  const [open, toggle] = useUzToggle();
  const id = useId();
  return (
    <div className="callout" style={{ background: "var(--lapis-bg)", borderColor: "color-mix(in srgb,var(--lapis) 30%,transparent)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}><h4>Whatʼs the difference? <span className="uzt" style={{ fontWeight: 500 }}>· Farqi nimada?</span></h4><UzButton open={open} toggle={toggle} id={id} /></div>
      <ul style={{ margin: "6px 0 0", paddingLeft: 20, display: "grid", gap: 8, fontSize: 16.5 }}>{b.en.map((s, i) => <li key={i}><Rich text={s} gloss /></li>)}</ul>
      <div className={`uz ${open ? "show" : ""}`} id={id} lang="uz"><ul style={{ margin: 0, paddingLeft: 20 }}>{b.uz.map((s, i) => <li key={i}><Rich text={s} /></li>)}</ul></div>
    </div>
  );
}

function Mistake({ b }: { b: Extract<Block, { t: "mistake" }> }) {
  const [open, toggle] = useUzToggle();
  const id = useId();
  return (
    <div className="mi" style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
        <div className="pair"><span className="x"><Rich text={b.wrong} /></span><span className="v"><Rich text={b.right} /></span></div>
        <UzButton open={open} toggle={toggle} id={id} />
      </div>
      <div className="why"><Rich text={b.why[0]} gloss /></div>
      <div className={`uz ${open ? "show" : ""}`} id={id} lang="uz"><p><Rich text={b.why[1]} /></p></div>
    </div>
  );
}

function Note({ b }: { b: Extract<Block, { t: "note" }> }) {
  const n = NOTE[b.tone];
  return <div className={`callout ${n.cls}`}><h4>{n.h} <span className="uzt" style={{ fontWeight: 500 }}>· {n.uz}</span></h4><Say en={b.en} uz={b.uz} /></div>;
}

export function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p": return <Say en={b.en} uz={b.uz} />;
    case "formula": return <Formula b={b} />;
    case "example": return <Example b={b} />;
    case "table": return <Table b={b} />;
    case "steps": return <Steps b={b} />;
    case "diff": return <Diff b={b} />;
    case "mistake": return <Mistake b={b} />;
    case "note": return <Note b={b} />;
    case "words": return (
      <div className="chips" aria-label="Words for this part · Bu qism uchun soʻzlar">
        {b.items.map(([en, uz]) => <span className="chip" key={en}>{en}<small lang="uz">{uz}</small></span>)}
      </div>);
  }
}
