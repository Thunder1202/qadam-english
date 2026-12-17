"use client";
import { useEffect, useState } from "react";
import { getTheme, setTheme, type Theme } from "@/lib/theme";

export function ThemeToggle({ className = "theme" }: { className?: string }) {
  const [t, setT] = useState<Theme | null>(null);
  useEffect(() => setT(getTheme()), []);
  const next: Theme = t === "dark" ? "light" : "dark";
  return (
    <button type="button" className={className} aria-label={`Switch to ${next} mode`}
      onClick={() => { setTheme(next); setT(next); }}>
      {t === "dark" ? "☀ Light" : "☾ Dark"}
    </button>
  );
}
