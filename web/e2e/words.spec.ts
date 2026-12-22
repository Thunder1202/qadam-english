import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers";
import { B1 } from "../src/data/b1";
import { pastAnswers } from "../src/lib/wordsQuiz";

const words = B1[0].words!;

test("quiz 10/10 opens own sentences; paste is blocked; a sentence is sent for checking", async ({ page }) => {
  await signInAs(page);
  await page.goto("/b1/1/words");
  await page.getByRole("button", { name: /start the quiz/ }).click();
  for (let i = 0; i < 10; i++) {
    const prompt = (await page.locator(".qcard .prompt").innerText()).trim();
    const byEn = words.find(w => w.en === prompt), byUz = words.find(w => w.uz === prompt);
    const past = await page.getByRole("textbox", { name: /past simple/ }).count();
    if (past) {
      const w = words.find(x => x.en === prompt.split("\n")[0].trim())!;
      await page.getByRole("textbox", { name: /past simple/ }).fill(pastAnswers(w)[0]);
      await page.getByRole("button", { name: /^Check/ }).click();
    } else if (byEn) await page.getByRole("button", { name: byEn.uz, exact: true }).click();
    else { await page.getByRole("textbox", { name: /English word/ }).fill(byUz!.en); await page.getByRole("button", { name: /^Check/ }).click(); }
    await page.getByRole("button", { name: i === 9 ? /See my score/ : /^Next/ }).click();
  }
  await expect(page.getByText("10/10").first()).toBeVisible();
  const box = page.getByRole("textbox", { name: /Your own sentence with/ }).first();
  const word = (await box.getAttribute("aria-label"))!.replace("Your own sentence with ", "");

  await box.focus();
  await page.evaluate(() => {
    const dt = new DataTransfer(); dt.setData("text/plain", "pasted text from somewhere else");
    document.activeElement!.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true }));
  });
  await expect(page.getByText(/Pasting is turned off/)).toBeVisible();
  await expect(box).toHaveValue("");

  await page.getByRole("button", { name: /^Send/ }).first().click();
  await expect(page.getByText(/at least 5 words/).first()).toBeVisible();

  await box.pressSequentially(`Yesterday my little brother wanted to ${word} with his friends`, { delay: 5 });
  await page.getByRole("button", { name: /^Send/ }).first().click();
  await expect(page.getByText(/waiting for the Supervisor/).first()).toBeVisible();

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("qd:QD-AZIZ:words-u1")!));
  expect(saved.sentences[0]).toMatchObject({ status: "pending" });
  expect(saved.sentences[0].stats.pastes).toBe(1);
  expect(saved.sentences[0].stats.keys).toBeGreaterThan(30);
});

test("word cards show verb forms and a listen button for every word and example", async ({ page }) => {
  await signInAs(page);
  await page.goto("/b1/1/words");
  await expect(page.getByText("grow up · grew up · grown up")).toBeVisible();
  await expect(page.getByText("bring up · brought up · brought up")).toBeVisible();
  await expect(page.getByRole("button", { name: "Listen: grow up" })).toBeVisible();
  await expect(page.locator(".wcard .speak")).toHaveCount(50);
  await expect(page.getByText("Menga bobomning ismini qoʻyishgan.")).toBeVisible();
  await expect(page.locator(".wcard .exuz")).toHaveCount(25);
});

test("a student who finished the unit with the old word list stays finished", async ({ page }) => {
  const at = 1, stats = { keys: 1, dels: 0, ms: 1, pastes: 0, events: [] };
  const step = { passed: true, score: 9, total: 10, tries: 1, at, detail: { sentences: 5 } };
  await signInAs(page, "QD-AZIZ", { units: { 1: { words: step } }, reviews: {} }, {
    "QD-AZIZ:words-u1": { rounds: [{ score: 9, at, missed: ["heritage"] }], sentences: ["inherit", "trace", "heritage", "originate", "reveal"].map(word => ({ word, text: `My own sentence with ${word}.`, status: "ok", stats, at })) },
  });
  await page.goto("/b1/1/words");
  await expect(page.getByText("Words step done")).toBeVisible();
  await expect(page.getByText("My own sentence with heritage.")).toBeVisible();
  const p = await page.evaluate(() => JSON.parse(localStorage.getItem("qd:QD-AZIZ:progress")!));
  expect(p.units[1].words.passed).toBe(true);
});
