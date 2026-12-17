import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers";
import { buildCheckpoint, buildReview } from "../src/lib/review";

const pass = { passed: true, score: 10, total: 10, tries: 1, at: 1 };
const unit = { grammar: pass, words: pass, listen: pass, writing: pass };
const units = Object.fromEntries([1, 2, 3, 4, 5, 6].map(n => [n, unit]));

test("review test 1 is locked until unit 3 is finished", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units: { 1: unit, 2: unit }, reviews: {} });
  await page.goto("/b1/review/1");
  await expect(page.getByText("Finish Unit 3 first")).toBeVisible();
});

test("passing review test 1 opens unit 4", async ({ page }) => {
  const qs = buildReview([1, 2, 3], { words: 12, grammar: 8, verbs: 0 }, 1).flatMap(e => e.questions);
  const attempts = qs.map(q => ({ qid: q.id, tries: [q.accepted[0]], result: "first", practiceOnly: false, at: 1 }));
  await signInAs(page, "QD-AZIZ", { units: { 1: unit, 2: unit, 3: unit }, reviews: {} }, { "QD-AZIZ:review-1": { round: 1, attempts } });
  await page.goto("/b1/review/1");
  await expect(page.getByText("Passed!")).toBeVisible();
  const p = await page.evaluate(() => JSON.parse(localStorage.getItem("qd:QD-AZIZ:progress")!));
  expect(p.reviews[1].passed).toBe(true);
  await page.goto("/b1/4");
  await expect(page.getByRole("heading", { name: "Mysteries in the Sky" })).toBeVisible();
});

test("the checkpoint is locked until review 2, then shows results by topic", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units, reviews: { 1: pass } });
  await page.goto("/b1/checkpoint");
  await expect(page.getByText("Pass Review test 2 first")).toBeVisible();

  const qs = buildCheckpoint(1).flatMap(e => e.questions);
  const attempts = qs.map((q, i) => ({ qid: q.id, tries: ["x"], result: q.topic === "Past simple" && i % 2 ? "shown" : "first", practiceOnly: false, at: 1 }));
  await signInAs(page, "QD-AZIZ", { units, reviews: { 1: pass, 2: pass } }, { "QD-AZIZ:checkpoint": { round: 1, attempts } });
  await page.goto("/b1/checkpoint");
  await expect(page.getByText("Results by topic")).toBeVisible();
  await expect(page.locator(".exbars").getByText("To be")).toBeVisible();
  await expect(page.locator(".exbars").getByText("Irregular verbs")).toBeVisible();
});

test("unit 7 opens only after the units 1–6 checkpoint, and its lesson works", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", { units, reviews: { 1: pass, 2: pass } });
  await page.goto("/b1?locked=7");
  await expect(page.getByText("Pass the Units 1–6 checkpoint first").first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Units 1–6 checkpoint/ })).toBeVisible();

  await signInAs(page, "QD-AZIZ", { units, reviews: { 1: pass, 2: pass }, checkpoint: pass });
  await page.goto("/b1/7");
  await expect(page.getByRole("heading", { name: "Plastic Planet" })).toBeVisible();
  await page.goto("/b1/7/grammar");
  await expect(page.getByRole("heading", { name: /Present Perfect/ }).first()).toBeVisible();
  await page.goto("/b1/7/listen");
  await expect(page.locator("audio")).toHaveAttribute("src", /bbc/);
});

test("review test 3 follows unit 9 and checkpoint 7–12 follows review 4", async ({ page }) => {
  const all = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map(n => [n, unit]));
  await signInAs(page, "QD-AZIZ", { units: all, reviews: { 1: pass, 2: pass }, checkpoint: pass });
  await page.goto("/b1/review/3");
  await expect(page.getByText("Finish Unit 9 first")).toBeVisible();
  await page.goto("/b1/checkpoint/2");
  await expect(page.getByRole("heading", { name: "Units 7–12 checkpoint" })).toBeVisible();
  await expect(page.getByText("Pass Review test 4 first")).toBeVisible();
});

test("unit 13 opens only after the units 7–12 checkpoint; review 6 and checkpoint 13–18 exist", async ({ page }) => {
  const all = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [i + 1, unit]));
  const reviews = { 1: pass, 2: pass, 3: pass, 4: pass };
  await signInAs(page, "QD-AZIZ", { units: all, reviews, checkpoint: pass });
  await page.goto("/b1?locked=13");
  await expect(page.getByText("Pass the Units 7–12 checkpoint first").first()).toBeVisible();

  await signInAs(page, "QD-AZIZ", { units: all, reviews, checkpoint: pass, checkpoint2: pass });
  await page.goto("/b1/13/grammar");
  await expect(page.getByRole("heading", { name: /Much, many, some, any/ }).first()).toBeVisible();
  await page.goto("/b1/review/6");
  await expect(page.getByText("Finish Unit 16 first")).toBeVisible();
  await page.goto("/b1/checkpoint/3");
  await expect(page.getByRole("heading", { name: "Units 13–18 checkpoint" })).toBeVisible();
});
