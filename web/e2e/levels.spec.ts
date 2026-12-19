import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers";

/* Levels A1 → B2 from each student's starting level (design: docs/superpowers/specs/2026-12-19-a1-a2-levels-design.md). */

test("a student with no starting level is on B1 as before; A1 and A2 show as coming", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: {}, reviews: {} });
  await page.goto("/home");
  // The side menu is folded away on phones, so read its text rather than ask for it to be visible.
  await expect(page.locator(".lvls span", { hasText: "A1" })).toContainText("Soon");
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
