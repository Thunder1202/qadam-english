/* The live website's sign-in and loading (server mode). The demo never calls these. */
import { store } from "./store";
import { flushAll, pull } from "./sync";
import type { DemoUser } from "@/data/demo";

export type LiveUser = DemoUser & { id: number };
export interface PendingLogin { id: string; ua: string; at: string }
export interface StudentInfo { id: number; name: string; telegram: boolean; tutor?: number | null; pending: PendingLogin[] }
export interface Named { id: number; name: string }
export type MeState = { status: "ok"; user: LiveUser } | { status: "pending" | "denied" | "signed-out" | "offline" };

const toUser = (p: { id: number; name: string; role: DemoUser["role"] }): LiveUser => ({ id: p.id, code: `P${p.id}`, name: p.name, role: p.role });

export async function liveSignIn(code: string): Promise<{ ok: true; telegram: boolean; botAsked: boolean } | { ok: false; reason: "bad" | "slow" | "offline" }> {
  try {
    const r = await fetch("/api/signin", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) return { ok: true, telegram: !!j.telegram, botAsked: !!j.botAsked };
    return { ok: false, reason: j.reason === "slow" ? "slow" : "bad" };
  } catch { return { ok: false, reason: "offline" }; }
}

/** Inside Telegram: sign in with the Telegram account. "unknown" = this Telegram isn't linked to anyone yet. */
export async function liveTelegramSignIn(initData: string): Promise<{ ok: true } | { ok: false; reason: "bad" | "unknown" | "offline" }> {
  try {
    const r = await fetch("/api/tg-signin", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ initData }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) return { ok: true };
    return { ok: false, reason: j.reason === "unknown" ? "unknown" : "bad" };
  } catch { return { ok: false, reason: "offline" }; }
}

/** “Sign in with Telegram” in a normal browser: returns the bot's start parameter, or null when offline. */
export async function liveTelegramLink(): Promise<string | null> {
  try {
    const r = await fetch("/api/tg-link", { method: "POST" });
    const j = await r.json().catch(() => ({}));
    return r.ok && typeof j.start === "string" ? j.start : null;
  } catch { return null; }
}

export async function liveMe(): Promise<MeState> {
  try {
    const r = await fetch("/api/me", { cache: "no-store" });
    if (r.status === 401) return { status: "signed-out" };
    if (!r.ok) return { status: "offline" };
    const j = await r.json();
    return j.status === "ok" ? { status: "ok", user: toUser(j.person) } : { status: j.status };
  } catch { return { status: "offline" }; }
}

export const STUDENTS_KEY = "_students"; // not synced: the Supervisor's list comes from the server

export async function loadStudents(): Promise<StudentInfo[] | null> {
  try {
    const r = await fetch("/api/students", { cache: "no-store" });
    if (!r.ok) return null;
    const list: StudentInfo[] = await r.json();
    store.set(STUDENTS_KEY, list);
    return list;
  } catch { return null; }
}

/** Brings this phone up to date: my own data, and for a Supervisor every student's. */
export async function liveLoad(u: LiveUser): Promise<void> {
  await flushAll();
  await pull(u.id);
  if (u.role === "supervisor") {
    const list = await loadStudents();
    if (list) await Promise.all(list.map(s => pull(s.id)));
  }
}

/** Sends what is still waiting, forgets this phone on the server, and clears this browser's copy. */
export async function liveSignOut(): Promise<void> {
  await flushAll();
  await fetch("/api/signout", { method: "POST" }).catch(() => {});
  for (const k of Object.keys(localStorage)) if (k.startsWith("qd:")) localStorage.removeItem(k);
  window.dispatchEvent(new CustomEvent("qd-store", { detail: "*" }));
}

export async function addStudent(name: string): Promise<{ id: number; name: string; code: string } | null> {
  const r = await fetch("/api/students", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name }) }).catch(() => null);
  if (!r?.ok) return null;
  const j = await r.json();
  await loadStudents();
  return { ...j.person, code: j.code };
}

export async function newCode(id: number): Promise<string | null> {
  const r = await fetch(`/api/students/${id}/code`, { method: "POST" }).catch(() => null);
  return r?.ok ? (await r.json()).code : null;
}

export async function decide(loginId: string, yes: boolean): Promise<boolean> {
  const r = await fetch(`/api/logins/${loginId}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ yes }) }).catch(() => null);
  await loadStudents();
  return !!r?.ok;
}

/** Students with no tutor yet (a Supervisor can take one). */
export async function loadFreeStudents(): Promise<Named[] | null> {
  const r = await fetch("/api/students/free", { cache: "no-store" }).catch(() => null);
  return r?.ok ? r.json() : null;
}

/** All tutors: only the owner gets the list (null for everyone else). */
export async function loadTutors(): Promise<Named[] | null> {
  const r = await fetch("/api/tutors", { cache: "no-store" }).catch(() => null);
  return r?.ok ? r.json() : null;
}

/** "Take": a student with no tutor becomes mine; their work is loaded at once. */
export async function takeStudent(id: number): Promise<boolean> {
  const r = await fetch(`/api/students/${id}/take`, { method: "POST" }).catch(() => null);
  if (!r?.ok) return false;
  await loadStudents();
  await pull(id);
  return true;
}

/** The owner moves a student to a tutor (null = nobody); a tutor can only let their own student go (null). */
export async function setTutor(id: number, tutor: number | null): Promise<boolean> {
  const r = await fetch(`/api/students/${id}/tutor`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tutor }) }).catch(() => null);
  await loadStudents();
  return !!r?.ok;
}

/** A new code for this person, for another phone or computer (the old code stops working). */
export async function myNewCode(): Promise<string | null> {
  const r = await fetch("/api/me/code", { method: "POST" }).catch(() => null);
  return r?.ok ? (await r.json()).code : null;
}
