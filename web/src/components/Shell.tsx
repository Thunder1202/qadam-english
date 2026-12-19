"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Icon } from "./Icon";
import { useCourse, useUser } from "@/lib/hooks";
import { signOut } from "@/lib/session";
import { LIVE } from "@/lib/config";
import { liveLoad, liveMe, liveSignOut, type LiveUser } from "@/lib/live";
import { flushAll } from "@/lib/sync";
import { LEVELS } from "@/data/levels";
import { nextTodo, unitDone } from "@/lib/progress";
import { levelState, openUnits } from "@/data/content";
import { LEVEL_CODE, type LevelId } from "@/lib/level";
import type { Role } from "@/data/demo";

type NavItem = { href: string; label: string; icon: string; match: (p: string) => boolean };

const inLevel = (p: string) => /^\/b[12](\/|$)/.test(p);
const STUDENT_NAV = (lv: LevelId): NavItem[] => [
  { href: "/home", label: "Home", icon: "home", match: p => p === "/home" },
  { href: `/${lv}`, label: `${LEVEL_CODE[lv]} units`, icon: "grid", match: inLevel },
  { href: "/verbs", label: "Irregular verbs", icon: "verbs", match: p => p.startsWith("/verbs") },
  { href: "/placement", label: "Level test", icon: "target", match: p => p.startsWith("/placement") },
];
const SUPERVISOR_NAV: NavItem[] = [
  { href: "/supervisor", label: "Students", icon: "eye", match: p => p.startsWith("/supervisor") },
  { href: "/b1", label: "Lessons", icon: "grid", match: inLevel },
  { href: "/verbs", label: "Irregular verbs", icon: "verbs", match: p => p.startsWith("/verbs") },
  { href: "/placement", label: "Level test", icon: "target", match: p => p.startsWith("/placement") },
];

/** Wraps every signed-in page. Sends signed-out visitors to sign-in, and keeps each role on its own pages. */
export function Shell({ role, children }: { role?: Role; children: React.ReactNode }) {
  const user = useUser();
  const router = useRouter();
  const path = usePathname();
  const course = useCourse();

  useEffect(() => {
    if (user === null) router.replace("/");
    else if (user && role && user.role !== role) router.replace(user.role === "supervisor" ? "/supervisor" : "/home");
  }, [user, role, router]);

  /* Live site: check this phone is still allowed, then bring its data up to date — on opening, on coming back
     to the tab (at most every 20 s), and when the internet returns. */
  const lastLoad = useRef(0);
  const userId = user ? (user as LiveUser).id : undefined;
  useEffect(() => {
    if (!LIVE || userId == null) return;
    const refresh = async () => {
      if (Date.now() - lastLoad.current < 20_000) return;
      lastLoad.current = Date.now();
      const me = await liveMe();
      if (me.status === "ok") await liveLoad(me.user);
      else if (me.status !== "offline") { await liveSignOut(); router.replace("/"); }
    };
    void refresh();
    const onVis = () => { if (document.visibilityState === "visible") void refresh(); };
    const onOnline = () => void flushAll();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("online", onOnline);
    return () => { document.removeEventListener("visibilitychange", onVis); window.removeEventListener("online", onOnline); };
  }, [userId, router]);

  async function out() {
    if (LIVE) await liveSignOut();
    signOut();
    router.replace("/");
  }

  if (!user || (role && user.role !== role)) return <div className="main" aria-busy="true" />;

  const lv = course.current, progress = course.all[lv], open = openUnits(lv);
  const sup = user.role === "supervisor";
  const nav = sup ? SUPERVISOR_NAV : STUDENT_NAV(lv);
  const done = Array.from({ length: open }, (_, i) => unitDone(progress, i + 1)).filter(Boolean).length;
  const todo = nextTodo(progress, open);
  const where = todo.kind === "step" ? `Unit ${todo.unit} of 18` : todo.kind === "review" ? `Review test ${todo.n}` : todo.kind === "checkpoint" ? "Checkpoint" : open < 18 ? "More soon" : "Finished";

  return (
    <div className="shell">
      <aside className="side" aria-label="Main menu">
        <div className="girih" />
        <div className="side-top">
          <Link href={user.role === "supervisor" ? "/supervisor" : "/home"} className="wordmark" style={{ textDecoration: "none" }}>
            <span className="mk star" />Qadam
          </Link>
          <ThemeToggle className="theme-btn on-dark" />
        </div>
        <nav className="snav">
          {nav.map(n => (
            <Link key={n.href} href={n.href} className={n.match(path) ? "on" : ""}><Icon name={n.icon} />{n.label}</Link>
          ))}
        </nav>
        <div>
          <h5>Levels</h5>
          <div className="lvls">
            {LEVELS.map(l => {
              const id = l.code.toLowerCase() as LevelId;
              const st = l.status === "soon" ? "soon" : levelState(id, course.start, course.all);
              if (st === "soon" || (st === "locked" && !sup)) return <span key={l.code}>{l.code}<small>{st === "soon" ? "Soon" : course.lock(id)?.en.replace("Finish ", "Opens after ").replace(" first", "")}</small></span>;
              const note = sup ? "Open" : st === "current" ? where : st === "skipped" ? "Skipped" : "Finished";
              return <Link key={l.code} href={`/${id}`} className={path.startsWith(`/${id}`) ? "on" : ""}>{l.code}<small>{note}</small></Link>;
            })}
          </div>
        </div>
        <div className="me">
          <div className="avatar">{user.name[0]}</div>
          <div style={{ minWidth: 0 }}>
            <b>{user.name}</b>
            <small>{user.role === "supervisor" ? "Supervisor · Nazoratchi" : `${LEVEL_CODE[lv]}: ${done} of 18 units done`}</small>
          </div>
          <button type="button" className="signout" aria-label="Sign out" title="Sign out"
            onClick={out}><Icon name="out" size={18} /></button>
        </div>
      </aside>
      <main className="main" id="main">
        <header className="mtop">
          <Link href={user.role === "supervisor" ? "/supervisor" : "/home"} className="wordmark" style={{ textDecoration: "none" }}>
            <span className="mk star" />Qadam
          </Link>
          <ThemeToggle className="theme-btn" />
        </header>
        {children}
      </main>
      <nav className="bottom" aria-label="Main menu">
        {nav.map(n => (
          <Link key={n.href} href={n.href} className={n.match(path) ? "on" : ""}><Icon name={n.icon} />{n.label.replace("Irregular verbs", "Verbs")}</Link>
        ))}
        <button type="button" className="bottom-out" onClick={out}><Icon name="out" />Sign out</button>
      </nav>
    </div>
  );
}
