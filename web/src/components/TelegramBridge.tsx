"use client";
import { useEffect } from "react";
import { setUpTelegram } from "@/lib/telegram";

/** Inside Telegram: loads Telegram's Mini App script and opens the site full-height. Does nothing in a normal browser. */
export function TelegramBridge() {
  useEffect(() => { setUpTelegram(); }, []);
  return null;
}
