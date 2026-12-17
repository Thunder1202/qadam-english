import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers";

const pass = { passed: true, score: 10, total: 10, tries: 1, at: 1 };
const unit = { grammar: pass, words: pass, listen: pass, writing: pass };
const PAGES = ["/home", "/b1", "/b1/1", "/b1/1/grammar", "/b1/1/practice", "/b1/1/words", "/b1/1/listen", "/b1/1/writing", "/verbs", "/b1/review/1", "/b1/checkpoint", "/b1/7/grammar", "/b1/12/practice", "/b1/review/4", "/b1/checkpoint/2", "/b1/18/grammar", "/b1/16/practice", "/b1/review/6", "/b1/checkpoint/3"];

test("no sideways scroll at 375 on any student page", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await signInAs(page, "QD-AZIZ", { units: { 1: unit, 2: unit, 3: unit }, reviews: {} });
  for (const p of PAGES) {
    await page.goto(p);
    await page.locator("main#main > *").first().waitFor();
    await page.waitForTimeout(300);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(over, p).toBeLessThanOrEqual(0);
  }
});

test("no sideways scroll at 375 on the Supervisor page", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await signInAs(page, "QD-SUPV");
  await page.goto("/supervisor");
  await page.getByRole("tab", { name: /Malika/ }).waitFor();
  const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(over).toBeLessThanOrEqual(0);
});

test("the Uzbek letters ʻ and ʼ render with a real glyph, not a box", async ({ page }) => {
  await signInAs(page);
  await page.goto("/home");
  await page.locator(".hero").waitFor();
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const ctx = document.createElement("canvas").getContext("2d")!;
    const out: Record<string, boolean> = {};
    for (const el of [document.querySelector("h1")!, document.querySelector("p")!]) {
      const cs = getComputedStyle(el);
      ctx.font = `${cs.fontWeight} 40px ${cs.fontFamily}`;
      const tofu = ctx.measureText("\u{10FFFD}").width;
      out[el.tagName] = ctx.measureText("ʻ").width !== tofu && ctx.measureText("ʼ").width !== tofu && ctx.measureText("ʻ").width > 0;
    }
    return out;
  });
  expect(Object.values(r).every(Boolean), JSON.stringify(r)).toBe(true);
});

test("a locked unit can't be opened by typing its address", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: { 1: { grammar: pass } }, reviews: {} });
  await page.goto("/b1/2/grammar");
  await expect(page).toHaveURL(/\/b1\?locked=2/);
  await expect(page.getByText(/Finish Words in Unit 1 first/).first()).toBeVisible();
});

test("signed-out visitors go to sign-in; a wrong code shows an error", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.goto("/home");
  await expect(page).toHaveURL(/\/$/);
  await page.getByLabel(/Your code/).fill("nope");
  await page.getByRole("button", { name: /Sign in/ }).click();
  await expect(page.locator("#code-err")).toContainText("Code not found");
});
