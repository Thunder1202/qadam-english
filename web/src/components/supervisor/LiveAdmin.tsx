"use client";
import { useEffect, useState } from "react";
import { addStudent, decide, loadStudents, newCode, type StudentInfo } from "@/lib/live";

const BOT = process.env.NEXT_PUBLIC_BOT_USERNAME;

export function deviceName(ua: string): string {
  const os = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? "Android phone" : /Windows/.test(ua) ? "Windows computer" : /Mac OS/.test(ua) ? "Mac" : "device";
  const br = /Edg\//.test(ua) ? "Edge" : /CriOS|Chrome\//.test(ua) ? "Chrome" : /FxiOS|Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "";
  return br ? `${os}, ${br}` : os;
}
const ago = (t: string) => { const m = Math.max(0, Math.round((Date.now() - Date.parse(t)) / 60000)); return m < 1 ? "just now" : m < 60 ? `${m} min ago` : `${Math.round(m / 60)} h ago`; };

/** Sign-ins waiting for a Yes: the Supervisor's backup when Telegram can't confirm. Refreshes every 10 s. */
export function PendingSignIns({ students }: { students: StudentInfo[] }) {
  useEffect(() => { const t = setInterval(() => void loadStudents(), 10_000); return () => clearInterval(t); }, []);
  const items = students.flatMap(s => s.pending.map(p => ({ s, p })));
  if (!items.length) return null;
  return (
    <section className="panel needs" aria-label="Sign-ins waiting">
      <h3 style={{ marginTop: 0 }}>Sign-ins waiting · Kirish soʻrovlari</h3>
      <ul>{items.map(({ s, p }) => (
        <li key={p.id}>
          <span><b>{s.name}</b> is signing in on a new {deviceName(p.ua)} · {ago(p.at)}{s.telegram ? " (also asked in Telegram)" : " (no Telegram yet)"}</span>
          <span style={{ display: "flex", gap: 8 }}>
            <button type="button" className="btn small" onClick={() => void decide(p.id, true)}>✅ Approve</button>
            <button type="button" className="btn small ghost" onClick={() => { if (window.confirm(`Block this sign-in for ${s.name}?`)) void decide(p.id, false); }}>❌ Block</button>
          </span>
        </li>))}
      </ul>
    </section>
  );
}

function CodeBox({ name, code }: { name: string; code: string }) {
  return (
    <div className="fb ok" role="status" style={{ marginTop: 12 }}>
      <h4 style={{ margin: 0 }}>{name}ʼs code: <span style={{ fontFamily: "var(--display)", letterSpacing: ".1em", userSelect: "all" }}>{code}</span></h4>
      <p style={{ margin: "6px 0 0" }}>Send it to {name}. It is shown only now: write it down. It works on the website and in the Telegram bot{BOT ? <> (<span style={{ userSelect: "all" }}>t.me/{BOT}?start={code}</span>)</> : null}.</p>
      <p className="uzt" style={{ margin: "4px 0 0", fontSize: 14 }}>Kodni {name}ga yuboring. U faqat hozir koʻrinadi.</p>
    </div>
  );
}

/** Add a student, or give one a new code (the old code stops working; progress stays). */
export function ManageStudents({ selected }: { selected?: { id: number; name: string } }) {
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [shown, setShown] = useState<{ name: string; code: string } | null>(null);
  const [err, setErr] = useState("");
  return (
    <section className="panel" aria-label="Manage students" style={{ marginTop: 24 }}>
      <h3 style={{ marginTop: 0 }}>Students and codes · Oʻquvchilar va kodlar</h3>
      <form style={{ display: "flex", gap: 8, flexWrap: "wrap" }} onSubmit={async e => {
        e.preventDefault(); if (!name.trim()) return;
        setBusy(true); setErr("");
        const r = await addStudent(name.trim());
        setBusy(false);
        if (r) { setShown({ name: r.name, code: r.code }); setName(""); } else setErr("Could not add. Check the internet and try again.");
      }}>
        <label htmlFor="new-student" className="sr-only">New studentʼs name</label>
        <input id="new-student" className="ans" style={{ flex: 1, minWidth: 180, fontSize: 16 }} placeholder="New studentʼs name" value={name} maxLength={40} onChange={e => setName(e.target.value)} />
        <button className="btn" type="submit" disabled={busy || !name.trim()}>Add a student</button>
      </form>
      {selected && <p style={{ margin: "14px 0 0" }}>
        <button type="button" className="btn small ghost" onClick={async () => {
          if (!window.confirm(`Make a new code for ${selected.name}? The old code stops working at once. Progress stays.`)) return;
          const c = await newCode(selected.id);
          if (c) setShown({ name: selected.name, code: c }); else setErr("Could not make a new code.");
        }}>New code for {selected.name}</button>
      </p>}
      {err && <p className="err" role="alert">{err}</p>}
      {shown && <CodeBox {...shown} />}
    </section>
  );
}
