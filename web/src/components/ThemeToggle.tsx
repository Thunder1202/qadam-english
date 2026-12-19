"use client";
import { useEffect, useState } from "react";
import { getTheme, setTheme, type Theme } from "@/lib/theme";
import { Icon } from "./Icon";

/** Light / dark switch. Shows the icon of the mode it switches to; `label` adds the word under or beside it. */
export function ThemeToggle({ className = "theme", label = false, size = 18 }: { className?: string; label?: boolean; size?: number }) {
  const [t, setT] = useState<Theme | null>(null);
  useEffect(() => setT(getTheme()), []);
  const next: Theme = t === "dark" ? "light" : "dark";
  const word = next === "light" ? "Light" : "Dark";
  return (
    <button type="button" className={className} aria-label={`Switch to ${next} mode`} title={`${word} mode`}
      onClick={() => { setTheme(next); setT(next); }}>
      <Icon name={next === "light" ? "sun" : "moon"} size={size} />{label && word}
    </button>
  );
}
