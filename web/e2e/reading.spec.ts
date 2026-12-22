import { test, expect, type Page } from "@playwright/test";
import { signInAs } from "./helpers";
import { B1_READING } from "../src/data/reading/b1";
import { C1_READING } from "../src/data/reading/c1";
import type { Reading } from "../src/data/reading/build";

const step = { passed: true, score: 10, total: 10, tries: 1, at: Date.UTC(2030, 0, 1) }; // after Reading was added
const others = { grammar: step, words: step, listen: step, writing: step };

async function answer(page: Page, r: Reading, wrong: number[] = []) {
  for (const [i, q] of r.questions.entries())
    await page.locator("fieldset").nth(i).getByRole("button", { name: q.options[wrong.includes(i) ? 1 : 0], exact: true }).click();
  await page.getByRole("button", { name: /Check answers/ }).click();
}

test("Reading: wrong answers are counted, then the paragraph is shown, then all right passes and opens the next unit", async ({ page }) => {
  const r = B1_READING[0];
  await signInAs(page, "QD-AZIZ", { units: { 1: others }, reviews: {} });
  await page.goto("/b1/2");
  await expect(page.getByText(/Finish Reading in Unit 1 first/).first()).toBeVisible();
  await page.goto("/b1/1/read");
  await expect(page.getByRole("heading", { name: r.title })).toBeVisible();
  await answer(page, r, [1, 2]);
  await expect(page.getByText("3/5 right")).toBeVisible();
  await expect(page.getByText(/Question 2: paragraph/)).toHaveCount(0); // first round: only the count
  await page.getByRole("button", { name: /Try again/ }).click();
  await answer(page, r, [1]);
  await expect(page.getByText(/Question 2: paragraph 1/)).toBeVisible();
  await page.getByRole("button", { name: /Try again/ }).click();
  await page.locator("fieldset").nth(1).getByRole("button", { name: r.questions[1].options[0], exact: true }).click(); // the right ones are kept
  await page.getByRole("button", { name: /Check answers/ }).click();
  await expect(page.getByText("5/5: you understood the text!")).toBeVisible();
  await expect(page.getByText(/In the text \(paragraph 2\)/).first()).toBeVisible();
  await page.reload();
  await expect(page.getByText("✓ Passed")).toBeVisible();
  await page.goto("/b1/2");
  await expect(page.getByRole("heading", { name: "Five steps · Besh bosqich" })).toBeVisible();
});

test("Reading: a help word opens in Uzbek, and the page fits the screen", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: {}, reviews: {} }, { "QD-AZIZ:level-start": "c1" });
  await page.goto("/c1/1/read");
  await expect(page.getByRole("heading", { name: C1_READING[0].title })).toBeVisible();
  await page.getByRole("button", { name: "evidently", exact: true }).click();
  await expect(page.getByText("aftidan")).toBeVisible();
  await expect(page.locator(".reading i").first()).toHaveText("really");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
});

test("Reading: a unit finished before Reading was added stays finished, and Reading is open there for practice", async ({ page }) => {
  const old = { ...step, at: Date.UTC(2026, 10, 1) };
  await signInAs(page, "QD-AZIZ", { units: { 1: { grammar: old, words: old, listen: old, writing: old } }, reviews: {} });
  await page.goto("/b1/2");
  await expect(page.getByRole("heading", { name: "Five steps · Besh bosqich" })).toBeVisible();
  await page.goto("/b1/1/read");
  await expect(page.getByRole("heading", { name: B1_READING[0].title })).toBeVisible();
});
