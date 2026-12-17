"use client";

/** 🔊 reads an English word or sentence aloud with the phone's or computer's own voice (no audio files needed). */
export function Say({ text, label }: { text: string; label?: string }) {
  function speak() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text.replace(/\bsomeone['’]s\b/gi, "someone's"));
    const voices = window.speechSynthesis.getVoices();
    u.voice = voices.find(v => v.lang === "en-GB") ?? voices.find(v => v.lang.startsWith("en")) ?? null;
    u.lang = "en-GB";
    u.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
  return <button type="button" className="speak" onClick={speak} aria-label={label ?? `Listen: ${text}`} title="Listen · Tinglash">🔊</button>;
}
