"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { signIn, currentUser } from "@/lib/session";
import { DEMO } from "@/lib/config";

export default function SignIn() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [err, setErr] = useState(false);

  useEffect(() => {
    const u = currentUser();
    if (u) router.replace(u.role === "supervisor" ? "/supervisor" : "/home");
  }, [router]);

  return (
    <div className="signin">
      <div className="art">
        <div className="girih" />
        <div className="wordmark"><span className="mk star" />Qadam</div>
        <div className="big">One step<em>every day.</em></div>
        <p>Free English for students in Uzbekistan. Words, grammar, listening and writing, from B1 up to IELTS.<br />
          <span style={{ color: "#8FE9E2" }}>Har kuni bir qadam.</span></p>
      </div>
      <form autoComplete="off" onSubmit={e => {
        e.preventDefault();
        const role = signIn(code);
        if (!role) { setErr(true); return; }
        router.replace(role === "supervisor" ? "/supervisor" : "/home");
      }}>
        <h2>Welcome</h2>
        <p className="muted" style={{ margin: 0 }}>Type the code your Supervisor gave you. You only do this once on each phone or computer.</p>
        <p className="uzt" style={{ margin: "6px 0 0", fontSize: 14.5 }}>Nazoratchingiz bergan kodni kiriting. Har bir telefon yoki kompyuterda faqat bir marta.</p>
        <label htmlFor="code">Your code · Kodingiz</label>
        <input className="code" id="code" name="code" placeholder="QD-XXXX" maxLength={12} spellCheck={false}
          value={code} onChange={e => { setCode(e.target.value); setErr(false); }} aria-invalid={err} aria-describedby={err ? "code-err" : undefined} />
        {err && <p className="err" id="code-err" role="alert">Code not found · Kod topilmadi</p>}
        <button className="btn wide" type="submit">Sign in · Kirish</button>
        {DEMO && <p className="hint">Demo codes: students <b>QD-AZIZ</b>, <b>QD-MALI</b>, <b>QD-JAVO</b> · Supervisor <b>QD-SUPV</b></p>}
      </form>
    </div>
  );
}
