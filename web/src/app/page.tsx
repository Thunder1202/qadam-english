"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signIn, currentUser } from "@/lib/session";
import { DEMO, LIVE } from "@/lib/config";
import { liveLoad, liveMe, liveSignIn, liveTelegramLink, liveTelegramSignIn } from "@/lib/live";
import { inTelegram, telegramInitData } from "@/lib/telegram";
import { store } from "@/lib/store";
import { ThemeToggle } from "@/components/ThemeToggle";

const BOT = process.env.NEXT_PUBLIC_BOT_USERNAME;
type Wait = null | { telegram: boolean; botAsked: boolean; denied?: boolean; link?: string };

export default function SignIn() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [err, setErr] = useState<null | "bad" | "slow" | "offline">(null);
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState<Wait>(null);
  const [tg, setTg] = useState<null | "trying" | "unknown" | "no-data">(null);
  const poll = useRef<ReturnType<typeof setInterval>>(undefined);
  const linking = useRef(false); // “Sign in with Telegram”: keep waiting while the bot hasn't made the sign-in yet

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
      if (!linking.current) clearInterval(poll.current);
    }
    return me.status;
  }
  function startPolling() { clearInterval(poll.current); poll.current = setInterval(check, 2500); }

  useEffect(() => {
    const u = currentUser();
    if (u) { go(u.role); return; }
    if (LIVE) void check().then(async s => {
      if (s === "ok" || s === "offline") return;
      // Opened inside Telegram: Telegram tells us who this is, so no code is needed
      const data = telegramInitData();
      if (data) {
        setTg("trying");
        const r = await liveTelegramSignIn(data);
        if (r.ok && (await check()) === "ok") return;
        setTg(r.ok ? null : r.reason === "unknown" ? "unknown" : null);
      } else if (inTelegram()) setTg("no-data");
      if (s === "pending") { setWait({ telegram: true, botAsked: false }); startPolling(); }
    });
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

  async function withTelegram() {
    setBusy(true);
    const start = await liveTelegramLink();
    setBusy(false);
    if (!start || !BOT) { setErr("offline"); return; }
    const link = `https://t.me/${BOT}?start=${start}`;
    linking.current = true;
    window.open(link, "_blank", "noopener");
    setWait({ telegram: true, botAsked: true, link });
    startPolling();
  }

  return (
    <div className="signin">
      <div className="art">
        <div className="girih" />
        <div className="art-top"><div className="wordmark"><span className="mk star" />Qadam</div><ThemeToggle className="theme-btn on-dark" /></div>
        <div className="big">One step<em>every day.</em></div>
        <p>Free English for students in Uzbekistan. Words, grammar, listening and writing, from A1 up to IELTS.<br />
          <span style={{ color: "#8FE9E2" }}>Har kuni bir qadam.</span></p>
      </div>
      {tg === "trying" ? (
        <div className="form" role="status" aria-live="polite">
          <h2>Signing in with Telegram…</h2>
          <p className="uzt" style={{ margin: 0, fontSize: 14.5 }}>Telegram orqali kirilmoqda…</p>
          <p className="hint"><span className="spin" aria-hidden /> One moment · Bir lahza</p>
        </div>
      ) : wait ? (
        <div className="form" role="status" aria-live="polite">
          {wait.denied ? <>
            <h2>Sign-in blocked</h2>
            <p className="muted" style={{ margin: 0 }}>This sign-in was refused. If it was you, ask your Supervisor.</p>
            <p className="uzt" style={{ margin: "6px 0 0", fontSize: 14.5 }}>Kirish rad etildi. Agar bu siz boʻlsangiz, Nazoratchingizga murojaat qiling.</p>
            <button className="btn wide ghost" type="button" onClick={() => { linking.current = false; setWait(null); setCode(""); }}>Back · Orqaga</button>
          </> : <>
            <h2>Check Telegram</h2>
            {wait.link ? <>
              <p className="muted" style={{ margin: 0 }}>Telegram opens the Qadam bot. Tap <b>Start</b>, then <b>✅ Yes, itʼs me</b>. This page opens by itself.</p>
              <p className="uzt" style={{ margin: "6px 0 0", fontSize: 14.5 }}>Telegramda Qadam boti ochiladi. <b>Start</b> ni, keyin <b>✅ Ha, bu men</b> ni bosing. Sahifa oʻzi ochiladi.</p>
              <a className="btn wide ghost" href={wait.link} target="_blank" rel="noopener noreferrer" style={{ marginTop: 14 }}>Telegram didnʼt open? Tap here · Bu yerni bosing</a>
            </> : wait.telegram ? <>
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
          {LIVE && BOT && tg !== "no-data" && <>
            <p className="or"><span>or · yoki</span></p>
            <button className="btn wide ghost" type="button" disabled={busy} onClick={withTelegram}>✈️ Sign in with Telegram · Telegram orqali kirish</button>
            <p className="muted" style={{ fontSize: 13.5, margin: "8px 0 0" }}>For students who already joined the Qadam bot. No code needed. · Qadam botiga qoʻshilganlar uchun, kod kerak emas.</p>
          </>}
          {LIVE && BOT && tg !== "no-data" && <p className="muted" style={{ fontSize: 14 }}>No code? Send <b>/code</b> to the bot <a href={`https://t.me/${BOT}`}>@{BOT}</a> in Telegram, or tap “Sign in with Telegram” above. · Kodingiz yoʻqmi? Telegramda botga <b>/code</b> yuboring.</p>}
          {tg === "unknown" && <p className="muted" style={{ fontSize: 14 }}>This Telegram account isnʼt linked to a student yet. Type your code once; next time Telegram signs you in. · Bu Telegram hali bogʻlanmagan. Kodingizni bir marta kiriting.</p>}
          {tg === "no-data" && <p className="muted" style={{ fontSize: 14 }}>Tip: open the site with the <b>☰ Lessons</b> button at the bottom-left of the bot chat, and Telegram signs you in by itself. · Maslahat: bot chatidagi pastki chap <b>☰ Lessons</b> tugmasi orqali oching, Telegram oʻzi kiritadi.</p>}
          {DEMO && <p className="hint">Demo codes: students <b>QD-AZIZ</b>, <b>QD-MALI</b>, <b>QD-JAVO</b> · Supervisor <b>QD-SUPV</b></p>}
        </form>
      )}
    </div>
  );
}
