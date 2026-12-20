import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers";

const pass = { passed: true, score: 10, total: 10, tries: 1, at: 1 };
const unit = { grammar: pass, words: pass, listen: pass, writing: pass };
const finishedB1 = {
  units: Object.fromEntries(Array.from({ length: 18 }, (_, i) => [i + 1, unit])),
  reviews: Object.fromEntries([1, 2, 3, 4, 5, 6].map(n => [n, pass])),
  checkpoint: pass, checkpoint2: pass, checkpoint3: pass,
};

test("B2 is locked until B1 is finished, and a B2 unit can't be opened by its address", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: {}, reviews: {} });
  await page.goto("/b2");
  await expect(page.getByRole("heading", { name: "B2 Upper-intermediate" })).toBeVisible();
  await expect(page.getByText("Finish B1 first").first()).toBeVisible();
  await page.goto("/b2/1/words");
  await expect(page).toHaveURL(/\/b2\?locked=1/);
});

test("after B1, home and the menu move to B2; B1 data stays where it was", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", finishedB1);
  await page.goto("/home");
  await expect(page.getByText("B2, Unit 1: Optimists and Pessimists")).toBeVisible();
  await expect(page.getByRole("link", { name: "B2 units" }).first()).toBeVisible();
  await page.goto("/b1");
  await expect(page.getByText("18/18")).toBeVisible();
});

test("after B1, B2 unit 1 grammar opens; all 18 units have grammar, later units wait for earlier ones", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", finishedB1);
  await page.goto("/b2/1/grammar");
  await expect(page.getByRole("heading", { name: /Present perfect continuous/ }).first()).toBeVisible();
  await page.goto("/b2/1/words");
  await expect(page.getByRole("heading", { name: /Words/ }).first()).toBeVisible();
  await page.goto("/b2/18/words");
  await expect(page).toHaveURL(/\/b2\?locked=18/);
  await expect(page.getByText("Finish Grammar in Unit 17 first").first()).toBeVisible();
  await expect(page.getByText("Coming soon")).toHaveCount(0);
});

test("there is no C2 level page yet", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: {}, reviews: {} });
  const res = await page.goto("/c2");
  expect(res?.status()).toBe(404);
});

test("the Supervisor can switch a student to B2", async ({ page }) => {
  await signInAs(page, "QD-SUPV");
  await page.goto("/supervisor");
  await page.getByRole("tab", { name: "B2" }).click();
  await expect(page.getByText("B2 units finished")).toBeVisible();
  await page.getByRole("tab", { name: "B1" }).click();
  await expect(page.getByText("B1 units finished")).toBeVisible();
});
