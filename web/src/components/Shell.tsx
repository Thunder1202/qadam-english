"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { Icon } from "./Icon";
import { useProgress, useUser } from "@/lib/hooks";
import { signOut } from "@/lib/session";
import { LEVELS } from "@/data/levels";
import { nextTodo, unitDone, OPEN_UNITS } from "@/lib/progress";
import type { Role } from "@/data/demo";

type NavItem = { href: string; label: string; icon: string; match: (p: string) => boolean };

const STUDENT_NAV: NavItem[] = [
  { href: "/home", label: "Home", icon: "home", match: p => p === "/home" },
  { href: "/b1", label: "B1 units", icon: "grid", match: p => p.startsWith("/b1") },
  { href: "/verbs", label: "Irregular verbs", icon: "verbs", match: p => p.startsWith("/verbs") },
];
const SUPERVISOR_NAV: NavItem[] = [
  { href: "/supervisor", label: "Students", icon: "eye", match: p => p.startsWith("/supervisor") },
  { href: "/b1", label: "B1 lessons", icon: "grid", match: p => p.startsWith("/b1") },
  { href: "/verbs", label: "Irregular verbs", icon: "verbs", match: p => p.startsWith("/verbs") },
];

/** Wraps every signed-in page. Sends signed-out visitors to sign-in, and keeps each role on its own pages. */
export function Shell({ role, children }: { role?: Role; children: React.ReactNode }) {
  const user = useUser();
  const router = useRouter();
  const path = usePathname();
  const [progress] = useProgress();

  useEffect(() => {
    if (user === null) router.replace("/");
    else if (user && role && user.role !== role) router.replace(user.role === "supervisor" ? "/supervisor" : "/home");
  }, [user, role, router]);

  if (!user || (role && user.role !== role)) return <div className="main" aria-busy="true" />;

  const nav = user.role === "supervisor" ? SUPERVISOR_NAV : STUDENT_NAV;
  const done = Array.from({ length: OPEN_UNITS }, (_, i) => unitDone(progress, i + 1)).filter(Boolean).length;
  const todo = nextTodo(progress);
  const where = todo.kind === "step" ? `Unit ${todo.unit} of 18` : todo.kind === "review" ? `Review test ${todo.n}` : "Checkpoint";

  return (
    <div className="shell">
      <aside className="side" aria-label="Main menu">
        <div className="girih" />
        <Link href={user.role === "supervisor" ? "/supervisor" : "/home"} className="wordmark" style={{ textDecoration: "none" }}>
          <span className="mk star" />Qadam
        </Link>
        <nav className="snav">
          {nav.map(n => (
            <Link key={n.href} href={n.href} className={n.match(path) ? "on" : ""}><Icon name={n.icon} />{n.label}</Link>
          ))}
        </nav>
        <div>
          <h5>Levels</h5>
          <div className="lvls">
            {LEVELS.map(l => l.status === "open"
              ? <Link key={l.code} href="/b1" className={path.startsWith("/b1") ? "on" : ""}>{l.code}<small>{user.role === "student" ? where : "Open"}</small></Link>
              : l.status === "after-b1"
                ? <span key={l.code}>{l.code}<small>Opens after B1</small></span>
                : <span key={l.code}>{l.code}<small>Soon</small></span>)}
          </div>
        </div>
        <div className="me">
          <div className="avatar">{user.name[0]}</div>
          <div style={{ minWidth: 0 }}>
            <b>{user.name}</b>
            <small>{user.role === "supervisor" ? "Supervisor · Nazoratchi" : `${done} of 18 units done`}</small>
          </div>
          <button type="button" className="signout" aria-label="Sign out" title="Sign out"
            onClick={() => { signOut(); router.replace("/"); }}><Icon name="out" size={18} /></button>
        </div>
      </aside>
      <main className="main" id="main">{children}</main>
      <nav className="bottom" aria-label="Main menu">
        {nav.map(n => (
          <Link key={n.href} href={n.href} className={n.match(path) ? "on" : ""}><Icon name={n.icon} />{n.label.replace("Irregular verbs", "Verbs")}</Link>
        ))}
        <button type="button" className="bottom-out" onClick={() => { signOut(); router.replace("/"); }}><Icon name="out" />Sign out</button>
      </nav>
    </div>
  );
}
