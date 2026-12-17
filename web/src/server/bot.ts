/** Asks the bot to send "Is this you? ✅ Yes / ❌ No" for one pending phone.
    The website never holds the bot token: it only knows the bot's address and a shared secret. */
export async function askBot(loginId: string): Promise<boolean> {
  const url = process.env.BOT_URL, secret = process.env.BOT_LOGIN_SECRET;
  if (!url || !secret) return false;
  try {
    const r = await fetch(`${url.replace(/\/$/, "")}/login`, {
      method: "POST", headers: { "content-type": "application/json", "x-qadam-secret": secret },
      body: JSON.stringify({ id: loginId }), signal: AbortSignal.timeout(8000),
    });
    return r.ok;
  } catch { return false; }
}

/** Asks the bot "which Telegram user opened the Mini App?". Only the bot can check Telegram's signature
    (it needs the bot token), so the website sends the raw data and gets back the Telegram user id, or null. */
export async function verifyTelegram(initData: string): Promise<number | null> {
  const url = process.env.BOT_URL, secret = process.env.BOT_LOGIN_SECRET;
  if (!url || !secret) return null;
  try {
    const r = await fetch(`${url.replace(/\/$/, "")}/tg-verify`, {
      method: "POST", headers: { "content-type": "application/json", "x-qadam-secret": secret },
      body: JSON.stringify({ initData }), signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return null;
    const { id } = await r.json() as { id?: unknown };
    return typeof id === "number" && Number.isSafeInteger(id) ? id : null;
  } catch { return null; }
}
