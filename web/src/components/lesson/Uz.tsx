"use client";
import { createContext, useContext, useEffect, useId, useState } from "react";
import { Rich } from "./Rich";

/** "Show all Uzbek": a counter so each press opens (or closes) every Uzbek box, while each box still has its own button. */
export const AllUzCtx = createContext<{ on: boolean; n: number }>({ on: false, n: 0 });

export function useUzToggle() {
  const all = useContext(AllUzCtx);
  const [open, setOpen] = useState(all.on);
  useEffect(() => setOpen(all.on), [all.on, all.n]);
  return [open, () => setOpen(o => !o)] as const;
}

export function UzButton({ open, toggle, id }: { open: boolean; toggle: () => void; id: string }) {
  return <button type="button" className="uzbtn" aria-expanded={open} aria-controls={id} onClick={toggle}>Oʻzbekcha</button>;
}

/** An English paragraph with its own Oʻzbekcha button. */
export function Say({ en, uz, as = "p" }: { en: string; uz: string; as?: "p" | "div" }) {
  const [open, toggle] = useUzToggle();
  const id = useId();
  const P = as;
  return (
    <div className="say">
      <div className="en"><P><Rich text={en} gloss /></P><UzButton open={open} toggle={toggle} id={id} /></div>
      <div className={`uz ${open ? "show" : ""}`} id={id} lang="uz"><p><Rich text={uz} /></p></div>
    </div>
  );
}
