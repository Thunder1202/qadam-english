import { findDemoUser, type DemoUser, type Role } from "@/data/demo";
import { store } from "./store";
import { LIVE } from "./config";

/** Demo: checks the code against the demo list. Later: asks the server, which keeps the real codes. */
export function signIn(code: string): Role | null {
  const u = findDemoUser(code);
  if (!u) return null;
  store.set("user", u);
  return u.role;
}
/** On the live site only a server sign-in counts (it has a numeric id). A sign-in left over from the demo is
    removed, together with the demo's data, so that phone goes to the real sign-in. */
export function currentUser(): DemoUser | null {
  const u = store.get<(DemoUser & { id?: number }) | null>("user", null);
  if (LIVE && u && typeof u.id !== "number") {
    if (typeof window !== "undefined") for (const k of Object.keys(localStorage)) if (k === "qd:user" || /^qd:QD-/.test(k)) localStorage.removeItem(k);
    return null;
  }
  return u;
}
export const signOut = (): void => store.remove("user");
/** Each student's data lives under their own code, so one browser can hold several demo students. */
export const userKey = (u: DemoUser, key: string) => `${u.code}:${key}`;
