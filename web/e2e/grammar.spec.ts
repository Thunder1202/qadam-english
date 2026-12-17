import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers";
import { lesson } from "../src/data/lessons/to-be";

const q1 = lesson.exercises[0].questions[0];
const wrong = "zzzz";

async function answerWith(page: import("@playwright/test").Page, text: string) {
  const box = page.getByRole("textbox", { name: /answer/i });
  await box.waitFor({ timeout: 8000 }).catch(() => {});
  if (await box.count()) { await box.fill(text); await page.getByRole("button", { name: /^check/i }).click(); return; }
  throw new Error("first question of To be should be a typed question");
}

test.beforeEach(async ({ page }) => { await signInAs(page); });

test("Oʻzbekcha toggle reveals uz text", async ({ page }) => {
  await page.goto("/b1/1/grammar");
  const first = page.locator(".say").first();
  await expect(first.locator(".uz")).toBeHidden();
  await first.getByRole("button", { name: "Oʻzbekcha" }).click();
  await expect(first.locator(".uz")).toBeVisible();
});

test("Show all Uzbek opens every uz block", async ({ page }) => {
  await page.goto("/b1/1/grammar");
  await page.getByRole("button", { name: /Show all Uzbek/ }).click();
  const hidden = await page.locator(".uz:not(.show)").count();
  expect(hidden).toBe(0);
});

test("wrong once shows Try again and a hint but not the answer", async ({ page }) => {
  expect(["type", "full"]).toContain(q1.kind);
  await page.goto("/b1/1/practice");
  await answerWith(page, wrong);
  const card = page.locator(".qcard");
  await expect(card.getByText(/Try again/)).toBeVisible();
  await expect(card.getByText(q1.hint[0].replace(/\*/g, "").slice(0, 20))).toBeVisible();
  await expect(card.getByText(/Right answer/)).toHaveCount(0);
});

test("wrong twice shows answer, why EN+UZ, translation", async ({ page }) => {
  await page.goto("/b1/1/practice");
  await answerWith(page, wrong);
  await answerWith(page, wrong + "x");
  const fb = page.locator(".fb.bad");
  await expect(fb.getByText(/Right answer/)).toBeVisible();
  await expect(fb.locator(".right")).toContainText(q1.accepted[0].replace(/\*/g, ""));
  await expect(fb.getByText(q1.tr)).toBeVisible();
  await expect(fb.locator('[lang="uz"]').first()).toBeVisible();
});

test("returned question says Practice only", async ({ page }) => {
  await page.goto("/b1/1/practice");
  await answerWith(page, wrong);
  await answerWith(page, wrong + "x");
  for (const q of lesson.exercises[0].questions.slice(1, 3)) {
    await page.getByRole("button", { name: /^Next/ }).click();
    await expect(page.getByText(/Practice only/)).toHaveCount(0);
    await answerWith(page, q.accepted[0]);
  }
  await page.getByRole("button", { name: /^Next/ }).click();
  await expect(page.getByText(/Practice only/)).toBeVisible();
});

test("results show % on first try and the 90% pass line", async ({ page }) => {
  const saved = lesson.exercises.flatMap(e => e.questions).map(q => ({ qid: q.id, tries: [q.accepted[0]], result: "first", practiceOnly: false, at: 1 }));
  await signInAs(page, "QD-AZIZ", undefined, { "QD-AZIZ:grammar-u1": saved });
  await page.goto("/b1/1/practice");
  await expect(page.getByText("100%").first()).toBeVisible();
  await expect(page.getByText(/90%/).first()).toBeVisible();
  await expect(page.getByText(/Passed/).first()).toBeVisible();
});

test("feedback box stacks at 375", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/b1/1/practice");
  await answerWith(page, wrong);
  await answerWith(page, wrong + "x");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("Next button is not hidden behind the phone menu", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/b1/1/practice");
  await answerWith(page, q1.accepted[0]);
  const next = page.getByRole("button", { name: /^Next/ });
  await expect(next).toBeInViewport();
  await page.waitForTimeout(600);
  const [b, nav] = await Promise.all([next.boundingBox(), page.locator("nav.bottom").boundingBox()]);
  expect(b!.y + b!.height).toBeLessThanOrEqual(nav!.y);
});
