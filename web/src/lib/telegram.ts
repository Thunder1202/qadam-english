/* The website opened inside Telegram as a Mini App. Telegram puts signed launch data (who is opening it)
   in the address after #tgWebAppData=…, and its script adds window.Telegram.WebApp. */
type TgWebApp = { initData?: string; ready?: () => void; expand?: () => void; platform?: string };
const KEY = "qd-tg-init";

export function initDataFromHash(hash: string): string {
  return new URLSearchParams(hash.replace(/^#/, "")).get("tgWebAppData") ?? "";
}

export function telegramApp(): TgWebApp | undefined {
  if (typeof window === "undefined") return undefined;
  return (window as unknown as { Telegram?: { WebApp?: TgWebApp } }).Telegram?.WebApp;
}

/** True when the page runs in Telegram's Mini App window. */
export function inTelegram(): boolean {
  if (typeof window === "undefined") return false;
  return !!(window as unknown as { TelegramWebviewProxy?: unknown }).TelegramWebviewProxy || /tgWebApp/.test(location.hash) || !!telegramApp()?.initData || !!safeGet();
}

/** The signed launch data, if Telegram gave any (a reply-keyboard button doesn't; the ☰ menu button does). */
export function telegramInitData(): string {
  if (typeof window === "undefined") return "";
  const d = telegramApp()?.initData || initDataFromHash(location.hash) || safeGet() || "";
  if (d) try { sessionStorage.setItem(KEY, d); } catch { /* private mode */ }
  return d;
}
function safeGet(): string { try { return sessionStorage.getItem(KEY) ?? ""; } catch { return ""; } }

/** Loads Telegram's script (only inside Telegram) and tells Telegram the page is ready and may fill the screen. */
export function setUpTelegram(): void {
  if (!inTelegram() || document.getElementById("tg-sdk")) return;
  telegramInitData(); // keep the launch data before anything changes the address
  const s = document.createElement("script");
  s.id = "tg-sdk";
  s.src = "https://telegram.org/js/telegram-web-app.js";
  s.async = true;
  s.onload = () => { const a = telegramApp(); a?.ready?.(); a?.expand?.(); };
  document.head.appendChild(s);
}
