import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers";

test.beforeEach(async ({ page }) => { await signInAs(page); await page.goto("/verbs"); });

test("searching in Uzbek finds go", async ({ page }) => {
  await page.getByRole("searchbox", { name: "Search verbs" }).fill("bor");
  await expect(page.locator("table.verbs").getByText("went", { exact: true })).toBeVisible();
});

test("cards mode hides V2 until tapped", async ({ page }) => {
  await page.getByRole("searchbox", { name: "Search verbs" }).fill("bring");
  await page.getByRole("combobox").selectOption("v2");
  await expect(page.locator("table.verbs").getByText("brought")).toHaveCount(1); // only V3 shows
  await page.getByRole("button", { name: "Show V2 of bring" }).click();
  await expect(page.locator("table.verbs").getByText("brought")).toHaveCount(2);
});

test("drill: wrong twice shows V1 – V2 – V3 in the why", async ({ page }) => {
  await page.getByRole("button", { name: "Start 10 verbs" }).click();
  const box = page.getByRole("textbox", { name: /answer/i });
  await box.fill("zzz"); await page.getByRole("button", { name: /^Check/ }).click();
  await expect(page.getByText(/Try again/)).toBeVisible();
  await page.getByRole("textbox", { name: /answer/i }).fill("zzzz"); await page.getByRole("button", { name: /^Check/ }).click();
  await expect(page.locator(".fb").getByText(/\w+ – \w+ – \w+/).first()).toBeVisible();
});
