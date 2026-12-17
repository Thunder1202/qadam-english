/* Listening: count only the time the audio actually played. Seeking forward adds nothing. */
export type Seg = [number, number];

/** Call on every timeupdate. A step of 0–1.5 s means it played; anything else is a seek. */
export function addPlayed(seg: Seg[], last: number | null, t: number): { seg: Seg[]; last: number } {
  if (last == null) return { seg, last: t };
  const d = t - last;
  if (d <= 0 || d >= 1.5) return { seg, last: t };
  const end = seg[seg.length - 1];
  const next = end && Math.abs(end[1] - last) < 0.01 ? [...seg.slice(0, -1), [end[0], t] as Seg] : [...seg, [last, t] as Seg];
  return { seg: next, last: t };
}

export function mergeSegs(seg: Seg[]): Seg[] {
  const s = seg.slice().sort((a, b) => a[0] - b[0]);
  const out: Seg[] = [];
  for (const [a, b] of s) {
    const l = out[out.length - 1];
    if (l && a <= l[1]) l[1] = Math.max(l[1], b); else out.push([a, b]);
  }
  return out;
}

export function listenedPct(seg: Seg[], duration: number): number {
  if (!duration) return 0;
  const sum = mergeSegs(seg).reduce((acc, [a, b]) => acc + (Math.min(b, duration) - Math.max(a, 0)), 0);
  return Math.min(100, Math.round((sum / duration) * 1000) / 10);
}
