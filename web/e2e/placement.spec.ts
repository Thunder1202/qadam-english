import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers";
import { PLACEMENT } from "../src/data/placement";

/* The optional level test (design: docs/superpowers/specs/2026-12-19-a1-a2-levels-design.md). */

async function answer(page: import("@playwright/test").Page, right: boolean, i: number) {
  const q = PLACEMENT[i];
  await expect(page.getByText(`Question ${i + 1} of 32`)).toBeVisible();
  if (q.kind === "choose") {
    const pick = right ? q.accepted[0] : q.options!.find(o => !q.accepted.includes(o))!;
    await page.locator(".opt", { hasText: pick }).first().click();
  } else if (q.kind === "rightwrong") {
    await page.locator(".opt", { hasText: (right ? q.accepted[0] : q.accepted[0] === "right" ? "wrong" : "right") === "right" ? "Right" : "Wrong" }).click();
  } else {
    await page.locator("input").first().fill(right ? q.accepted[0] : "zzz");
    await page.keyboard.press("Enter");
  }
}

test("a student takes the level test: right on A1 and A2, wrong after, suggests A2", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: {}, reviews: {} });
  await page.goto("/placement");
  await page.getByRole("button", { name: /Start/ }).click();
  for (let i = 0; i < 32; i++) await answer(page, PLACEMENT[i].part <= 2, i);
  await expect(page.getByText("Suggested starting level: A2").first()).toBeVisible();
  const saved = JSON.parse((await page.evaluate(() => localStorage.getItem("qd:QD-AZIZ:placement")))!);
  expect(saved.parts).toEqual([8, 8, 0, 0]);
});

test("leaving the test halfway saves nothing and starts again at question 1", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: {}, reviews: {} });
  await page.goto("/placement");
  await page.getByRole("button", { name: /Start/ }).click();
  for (let i = 0; i < 5; i++) await answer(page, true, i);
  await page.reload();
  expect(await page.evaluate(() => localStorage.getItem("qd:QD-AZIZ:placement"))).toBeNull();
  await page.getByRole("button", { name: /Start/ }).click();
  await expect(page.getByText("Question 1 of 32")).toBeVisible();
});
