/* Demo sign-in codes. Fake: the real codes live only in the server's private settings. */
export type Role = "student" | "supervisor";
export interface DemoUser { code: string; role: Role; name: string }

export const DEMO_USERS: DemoUser[] = [
  { code: "QD-AZIZ", role: "student", name: "Aziz" },
  { code: "QD-MALI", role: "student", name: "Malika" },
  { code: "QD-JAVO", role: "student", name: "Javohir" },
  { code: "QD-SUPV", role: "supervisor", name: "Supervisor" },
];

export function findDemoUser(code: string): DemoUser | null {
  const c = code.trim().toUpperCase().replace(/\s+/g, "");
  return DEMO_USERS.find(u => u.code === c) ?? null;
}
