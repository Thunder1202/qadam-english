import { findDemoUser, type DemoUser, type Role } from "@/data/demo";
import { store } from "./store";

/** Demo: checks the code against the demo list. Later: asks the server, which keeps the real codes. */
export function signIn(code: string): Role | null {
  const u = findDemoUser(code);
  if (!u) return null;
  store.set("user", u);
  return u.role;
}
export const currentUser = (): DemoUser | null => store.get<DemoUser | null>("user", null);
export const signOut = (): void => store.remove("user");
/** Each student's data lives under their own code, so one browser can hold several demo students. */
export const userKey = (u: DemoUser, key: string) => `${u.code}:${key}`;
