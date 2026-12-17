import { newToken, telegramStartParam } from "@/server/codes";
import { json, setToken } from "@/server/http";

/** “Sign in with Telegram” in a normal browser: this browser gets a new sign-in key (cookie); the bot link carries its hash.
    Nothing is signed in until the person opens the link in their own Telegram and taps ✅ Yes. */
export async function POST() {
  const token = newToken();
  await setToken(token);
  return json({ start: telegramStartParam(token) });
}
