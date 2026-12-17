"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signIn, currentUser } from "@/lib/session";
import { DEMO, LIVE } from "@/lib/config";
import { liveLoad, liveMe, liveSignIn } from "@/lib/live";
import { store } from "@/lib/store";

const BOT = process.env.NEXT_PUBLIC_BOT_USERNAME;
type Wait = null | { telegram: boolean; botAsked: boolean; denied?: boolean };

export default function SignIn() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [err, setErr] = useState<null | "bad" | "slow" | "offline">(null);
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState<Wait>(null);
  const poll = useRef<ReturnType<typeof setInterval>>(undefined);

  const go = (role: string) => router.replace(role === "supervisor" ? "/supervisor" : "/home");

  async function check() {
    const me = await liveMe();
    if (me.status === "ok") {
      clearInterval(poll.current);
      store.set("user", me.user);
      await liveLoad(me.user);
      go(me.user.role);
    } else if (me.status === "denied") {
      clearInterval(poll.current);
      setWait(w => ({ ...(w ?? { telegram: true, botAsked: false }), denied: true }));
    } else if (me.status === "signed-out") {
      clearInterval(poll.current);
    }
    return me.status;
  }
  function startPolling() { clearInterval(poll.current); poll.current = setInterval(check, 2500); }

  useEffect(() => {
    const u = currentUser();
    if (u) { go(u.role); return; }
    if (LIVE) void check().then(s => { if (s === "pending") { setWait({ telegram: true, botAsked: false }); startPolling(); } });
    return () => clearInterval(poll.current);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!LIVE) {
      const role = signIn(code);
      if (!role) { setErr("bad"); return; }
      go(role);
      return;
    }
    setBusy(true);
    const r = await liveSignIn(code);
    setBusy(false);
    if (!r.ok) { setErr(r.reason); return; }
    setWait({ telegram: r.telegram, botAsked: r.botAsked });
    startPolling();
  }

  return (
    <div className="signin">
      <div className="art">
        <div className="girih" />
        <div className="wordmark"><span className="mk star" />Qadam</div>
        <div className="big">One step<em>every day.</em></div>
        <p>Free English for students in Uzbekistan. Words, grammar, listening and writing, from B1 up to IELTS.<br />
          <span style={{ color: "#8FE9E2" }}>Har kuni bir qadam.</span></p>
      </div>
      {wait ? (
        <div className="form" role="status" aria-live="polite">
          {wait.denied ? <>
            <h2>Sign-in blocked</h2>
            <p className="muted" style={{ margin: 0 }}>This sign-in was refused. If it was you, ask your Supervisor.</p>
            <p className="uzt" style={{ margin: "6px 0 0", fontSize: 14.5 }}>Kirish rad etildi. Agar bu siz boʻlsangiz, Nazoratchingizga murojaat qiling.</p>
            <button className="btn wide ghost" type="button" onClick={() => { setWait(null); setCode(""); }}>Back · Orqaga</button>
          </> : <>
            <h2>Check Telegram</h2>
            {wait.telegram ? <>
              <p className="muted" style={{ margin: 0 }}>We sent a message to your Telegram from the Qadam bot. Tap <b>✅ Yes, itʼs me</b> there, and this page opens by itself.</p>
              <p className="uzt" style={{ margin: "6px 0 0", fontSize: 14.5 }}>Telegramdagi Qadam botiga xabar yubordik. U yerda <b>✅ Ha, bu men</b> tugmasini bosing, sahifa oʻzi ochiladi.</p>
              {!wait.botAsked && <p className="muted" style={{ fontSize: 14 }}>No message? Your Supervisor can approve this sign-in on their page.</p>}
            </> : <>
              <p className="muted" style={{ margin: 0 }}>Your Supervisor will approve this sign-in on their page. You can also open the Qadam bot in Telegram{BOT ? <> (<a href={`https://t.me/${BOT}`}>@{BOT}</a>)</> : null} and send it your code, so next time Telegram can confirm.</p>
              <p className="uzt" style={{ margin: "6px 0 0", fontSize: 14.5 }}>Nazoratchingiz bu kirishni tasdiqlaydi. Telegramda Qadam botini ochib, kodingizni yuborsangiz, keyingi safar Telegram orqali tasdiqlaysiz.</p>
            </>}
            <p className="hint"><span className="spin" aria-hidden /> Waiting… · Kutilmoqda…</p>
          </>}
        </div>
      ) : (
        <form autoComplete="off" onSubmit={submit}>
          <h2>Welcome</h2>
          <p className="muted" style={{ margin: 0 }}>Type the code your Supervisor gave you. You only do this once on each phone or computer.</p>
          <p className="uzt" style={{ margin: "6px 0 0", fontSize: 14.5 }}>Nazoratchingiz bergan kodni kiriting. Har bir telefon yoki kompyuterda faqat bir marta.</p>
          <label htmlFor="code">Your code · Kodingiz</label>
          <input className="code" id="code" name="code" placeholder="QD-XXXX" maxLength={24} spellCheck={false} autoCapitalize="characters"
            value={code} onChange={e => { setCode(e.target.value); setErr(null); }} aria-invalid={!!err} aria-describedby={err ? "code-err" : undefined} />
          {err && <p className="err" id="code-err" role="alert">{err === "slow" ? "Too many wrong codes. Wait 15 minutes · 15 daqiqa kuting" : err === "offline" ? "No internet. Try again · Internet yoʻq" : "Code not found · Kod topilmadi"}</p>}
          <button className="btn wide" type="submit" disabled={busy}>{busy ? "Checking…" : "Sign in · Kirish"}</button>
          {DEMO && <p className="hint">Demo codes: students <b>QD-AZIZ</b>, <b>QD-MALI</b>, <b>QD-JAVO</b> · Supervisor <b>QD-SUPV</b></p>}
        </form>
      )}
    </div>
  );
}
