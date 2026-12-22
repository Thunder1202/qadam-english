import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers";
import { B1 } from "../src/data/b1";

const u = B1[0];

test("listening questions stay locked under 85%, open at 85%, all right passes", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", undefined, { "QD-AZIZ:listen-u1": { seg: [[0, 60]], duration: 360, pct: 16.7, plays: 1, rounds: [] } });
  await page.route("**/*.mp3", r => r.abort());
  await page.goto("/b1/1/listen");
  // Audio blocked here → fallback offers BBC + tick box; but the saved 16.7% must not open the questions on its own.
  await expect(page.getByRole("button", { name: /Check answers/ })).toHaveCount(0);

  await signInAs(page, "QD-AZIZ", undefined, { "QD-AZIZ:listen-u1": { seg: [[0, 310]], duration: 360, pct: 86.1, plays: 2, rounds: [] } });
  await page.goto("/b1/1/listen");
  for (const q of u.listen!.questions) await page.getByRole("button", { name: q.options[0], exact: true }).click();
  await page.getByRole("button", { name: /Check answers/ }).click();
  await expect(page.getByText(/you really listened/)).toBeVisible();
  const p = await page.evaluate(() => JSON.parse(localStorage.getItem("qd:QD-AZIZ:progress")!));
  expect(p.units[1].listen).toMatchObject({ passed: true, tries: 1 });
});

test("writing needs enough words and unit words, blocks paste, and records typing", async ({ page }) => {
  await signInAs(page);
  await page.goto("/b1/1/writing");
  const box = page.getByRole("textbox", { name: "Your text" });
  await box.pressSequentially("Hello Sam, my name is Aziz. ", { delay: 2 });
  await page.getByRole("button", { name: /Send to my Supervisor/ }).click();
  await expect(page.getByText(/more words first/)).toBeVisible();

  const unitWords = u.words!.slice(0, 5).map(w => w.en).join(", ");
  const body = `I want to tell you about ${unitWords}. ` + "My family is big and we live in a small town near the river ".repeat(9);
  await box.pressSequentially(body, { delay: 1 });
  await page.getByRole("button", { name: /Send to my Supervisor/ }).click();
  await expect(page.getByText(/Writing step done/)).toBeVisible();
  const rec = await page.evaluate(() => JSON.parse(localStorage.getItem("qd:QD-AZIZ:writing-u1")!));
  expect(rec.submitted.words).toBeGreaterThanOrEqual(100);
  expect(rec.stats.keys).toBeGreaterThan(400);
  expect(rec.stats.events.length).toBeGreaterThan(0);
});

test("listening: speed buttons work and episode words can be ticked as heard", async ({ page }) => {
  await signInAs(page);
  await page.goto("/b1/1/listen");
  await page.getByRole("button", { name: "0.75×" }).click();
  await expect(page.getByRole("button", { name: "0.75×" })).toHaveAttribute("aria-pressed", "true");
  expect(await page.locator("audio").evaluate(a => (a as HTMLAudioElement).playbackRate)).toBe(0.75);
  await page.getByRole("button", { name: /typical/ }).click();
  await expect(page.getByText(`1/${u.listen!.words.length} heard`)).toBeVisible();
});

test("writing: Uzbek plan, phrase meanings, an example answer and a checklist", async ({ page }) => {
  await signInAs(page);
  await page.goto("/b1/1/writing");
  await expect(page.getByText("Salomlashish va nega yozayotganingiz")).toBeVisible();
  await expect(page.getByText("Emailing uchun rahmat!")).toBeVisible();
  await page.getByText("Example answer · Namuna").click();
  await expect(page.getByText(/what you did last weekend/)).toBeVisible();
  await page.getByLabel(/I used paragraphs/).check();
  await expect(page.getByLabel(/I used paragraphs/)).toBeChecked();
});
