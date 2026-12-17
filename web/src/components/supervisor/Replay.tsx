"use client";
import { useEffect, useRef, useState } from "react";
import type { TypingStats } from "@/lib/typing";

/** Plays the typing snapshots back, faster than real time but keeping the pauses visible. */
export function Replay({ events }: { events: TypingStats["events"] }) {
  const [i, setI] = useState(events.length - 1);
  const [playing, setPlaying] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    if (!playing) return;
    if (i >= events.length - 1) { setPlaying(false); return; }
    const gap = events[i + 1].t - events[i].t;
    t.current = setTimeout(() => setI(i + 1), Math.min(900, Math.max(60, gap / 12)));
    return () => clearTimeout(t.current);
  }, [playing, i, events]);
  if (!events.length) return <p className="muted">No typing recorded.</p>;
  const pause = i > 0 ? Math.round((events[i].t - events[i - 1].t) / 1000) : 0;
  return (
    <div className="aside-card" style={{ background: "var(--surface-2)" }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 10 }}>
        <button type="button" className="btn small" onClick={() => { setI(0); setPlaying(true); }}>▶ Play typing replay</button>
        {playing && <button type="button" className="btn small ghost" onClick={() => setPlaying(false)}>Pause</button>}
        <span className="muted" style={{ fontSize: 13.5 }}>Step {i + 1} of {events.length}{pause > 20 ? ` · paused ${pause}s here` : ""}</span>
      </div>
      <pre className="replay" aria-live="off">{events[i].text}</pre>
    </div>
  );
}
