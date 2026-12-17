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
