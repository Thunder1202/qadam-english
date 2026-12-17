import type { Page } from "@playwright/test";

/** Signs in as a demo user and optionally sets progress, by writing what the site itself saves. */
export async function signInAs(page: Page, code = "QD-AZIZ", progress?: unknown, extra: Record<string, unknown> = {}) {
  const user = { "QD-AZIZ": { code: "QD-AZIZ", role: "student", name: "Aziz" }, "QD-SUPV": { code: "QD-SUPV", role: "supervisor", name: "Supervisor" } }[code];
  await page.goto("/");
  await page.evaluate(([u, p, x]) => {
    localStorage.clear();
    localStorage.setItem("qd:user", JSON.stringify(u));
    if (p) localStorage.setItem(`qd:${(u as { code: string }).code}:progress`, JSON.stringify(p));
    for (const [k, v] of Object.entries(x as Record<string, unknown>)) localStorage.setItem(`qd:${k}`, JSON.stringify(v));
  }, [user, progress, extra] as const);
}
