"use client";
import { useState } from "react";
import { LIVE } from "@/lib/config";
import { myNewCode } from "@/lib/live";

const BOT = process.env.NEXT_PUBLIC_BOT_USERNAME;

/** “Use Qadam on another phone or computer”: a new code, shown once. Inside Telegram nobody needs a code,
    so people may not know they can get one: this says so where they already are. */
export function MyCode() {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);
  if (!LIVE) return null;
  return (
    <section className="panel" aria-label="Code for another device" style={{ marginTop: 24 }}>
      <h3 style={{ marginTop: 0 }}>🔑 On another phone or computer · Boshqa qurilmada</h3>
      <p style={{ margin: "0 0 4px" }}>Want to study in a normal browser too? Get your code here and type it on the sign-in page. You can also send <b>/code</b> to the bot{BOT ? <> (<a href={`https://t.me/${BOT}`}>@{BOT}</a>)</> : null}.</p>
      <p className="uzt" style={{ margin: "0 0 12px", fontSize: 14 }}>Oddiy brauzerda ham oʻqimoqchimisiz? Kodingizni shu yerdan oling va kirish sahifasida kiriting. Yoki botga <b>/code</b> yuboring.</p>
      {code
        ? <div className="fb ok" role="status">
            <h4 style={{ margin: 0 }}>Your code: <span style={{ fontFamily: "var(--display)", letterSpacing: ".1em", userSelect: "all" }}>{code}</span></h4>
            <p style={{ margin: "6px 0 0" }}>Write it down: it is shown only now. Each time someone signs in with it, Telegram asks you “Is this you?”, so only you can get in. Your old code no longer works.</p>
            <p className="uzt" style={{ margin: "4px 0 0", fontSize: 14 }}>Yozib oling: u faqat hozir koʻrinadi. Har safar kimdir shu kod bilan kirsa, Telegram sizdan “Bu sizmisiz?” deb soʻraydi. Eski kod endi ishlamaydi.</p>
          </div>
        : <button type="button" className="btn small" disabled={busy} onClick={async () => {
            if (!window.confirm("Get a new code? Your old code (if you had one) stops working.")) return;
            setBusy(true); setErr(false);
            const c = await myNewCode();
            setBusy(false);
            if (c) setCode(c); else setErr(true);
          }}>Get my code · Kodimni olish</button>}
      {err && <p className="err" role="alert">Could not get a code. Check the internet and try again.</p>}
    </section>
  );
}
