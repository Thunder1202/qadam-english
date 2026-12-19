import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers";

/* Levels A1 → B2 from each student's starting level (design: docs/superpowers/specs/2026-12-19-a1-a2-levels-design.md). */

test("a student with no starting level is on B1 as before; A1 (has units) is skipped, A2 is coming", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: {}, reviews: {} });
  await page.goto("/home");
  // The side menu is folded away on phones, so read its text rather than ask for it to be visible.
  await expect(page.locator('.lvls a[href="/a1"]')).toContainText("Skipped");
  await expect(page.locator(".lvls span", { hasText: "A2" })).toContainText("Soon");
  await page.goto("/b1");
  await expect(page.getByRole("heading", { name: "B1 Intermediate" })).toBeVisible();
  await page.goto("/b1/1/grammar");
  await expect(page).toHaveURL(/\/b1\/1\/grammar/);
});

test("a student who starts at B2 has B1 marked skipped but still open", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: {}, reviews: {} }, { "QD-AZIZ:level-start": "b2" });
  await page.goto("/home");
  await expect(page.getByText("B2, Unit 1:")).toBeVisible();
  await expect(page.locator('.lvls a[href="/b1"]')).toContainText("Skipped");
  await page.goto("/b1");
  await expect(page.getByText("Skipped: open for practice").first()).toBeVisible();
  await page.goto("/b2/1/grammar");
  await expect(page).toHaveURL(/\/b2\/1\/grammar/);
});

test("the A1 map exists and says its units are coming soon", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: {}, reviews: {} });
  const res = await page.goto("/a1");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "A1 Beginner" })).toBeVisible();
  await expect(page.getByText("Hello!").first()).toBeVisible();
});

test("the Supervisor picks a student's starting level and sees the level test result", async ({ page }) => {
  await signInAs(page, "QD-SUPV", undefined, { "QD-AZIZ:placement": { at: 1, parts: [8, 6, 3, 1], suggest: "a2" } });
  await page.goto("/supervisor");
  await page.getByRole("tab", { name: /Aziz/ }).click();
  const pick = page.getByLabel("Starting level · Boshlangʻich daraja");
  await expect(pick).toHaveValue("b1");
  const a1 = pick.locator('option[value="a1"]');
  if (await a1.isDisabled()) await expect(a1).toContainText("not ready yet");
  await expect(page.getByText("Level test: suggests A2 (A1 8/8, A2 6/8, B1 3/8, B2 1/8)")).toBeVisible();
  await pick.selectOption("b2");
  expect(await page.evaluate(() => localStorage.getItem("qd:QD-AZIZ:level-start"))).toBe('"b2"');
});

const pass = { passed: true, score: 10, total: 10, tries: 1, at: 1 };
const done = { units: Object.fromEntries(Array.from({ length: 18 }, (_, i) => [i + 1, { grammar: pass, words: pass, listen: pass, writing: pass }])), reviews: Object.fromEntries([1, 2, 3, 4, 5, 6].map(n => [n, pass])), checkpoint: pass, checkpoint2: pass, checkpoint3: pass };

test("a student who came up from A2 gets the short test on B1 grammar A2 already taught", async ({ page }) => {
  // Started at A2 and finished it. (A2 has no units yet, so it can't hold B1 back; A1 can't be finished until all 18 units exist.)
  await signInAs(page, "QD-AZIZ", { units: {}, reviews: {} }, { "QD-AZIZ:level-start": "a2", "QD-AZIZ:a2-progress": done });
  await page.goto("/b1/1/grammar");
  await expect(page.getByText("You learned this in A1/A2").first()).toBeVisible();
  await expect(page.getByText("(short test)").first()).toBeVisible();
});

test("a student who started at B1 sees the full B1 lesson", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: {}, reviews: {} });
  await page.goto("/b1/1/grammar");
  await expect(page.getByText("You learned this in A1/A2")).toHaveCount(0);
});

test("an A1 student opens unit 1: grammar with Uzbek shown, 15 words, VOA listening, a short writing task", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: {}, reviews: {} }, { "QD-AZIZ:level-start": "a1" });
  await page.goto("/home");
  await expect(page.getByText("A1, Unit 1:").first()).toBeVisible();
  await page.goto("/a1/1/grammar");
  await expect(page.getByRole("heading", { name: /to be: am \/ is \/ are/ }).first()).toBeVisible();
  await expect(page.getByText("Oʻzbek tilida *Men talabaman*".replace(/\*/g, "")).first()).toBeVisible(); // Uzbek open by default at A1
  await page.goto("/a1/1/words");
  await expect(page.getByText("15 new words").first()).toBeVisible();
  await page.goto("/a1/1/listen");
  await expect(page.getByText("Lesson 2: Hello, I'm Anna!").first()).toBeVisible();
  await expect(page.locator("audio")).toHaveAttribute("src", /voa-audio\.voanews\.eu/);
  await page.goto("/a1/1/writing");
  await expect(page.getByText("at least 15 words, with 3 words from this unit").first()).toBeVisible();
  await expect(page.getByText("Salom va ismingiz").first()).toBeVisible();
});
