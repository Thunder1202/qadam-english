import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers";
import { B1 } from "../src/data/b1";

const u = B1[0];
const pass = { passed: true, score: 10, total: 10, tries: 1, at: 1 };
const read = (page: import("@playwright/test").Page, k: string) => page.evaluate(key => JSON.parse(localStorage.getItem(key)!), `qd:${k}`);

test("writing: tapping Send right after the last key keeps the text sent", async ({ page }) => {
  const words = u.words!.slice(0, 8).map(w => w.en).join(", ");
  const draft = `I want to tell you about ${words}. ` + "My family is big and we live in a small town near the river ".repeat(9);
  await signInAs(page, "QD-AZIZ", undefined, { "QD-AZIZ:writing-u1": { text: draft, stats: null } });
  await page.goto("/b1/1/writing");
  await page.getByRole("textbox", { name: "Your text" }).press("End");
  await page.keyboard.type(" Bye");
  await page.getByRole("button", { name: /Send to my Supervisor/ }).click();
  await page.waitForTimeout(800);
  expect((await read(page, "QD-AZIZ:writing-u1")).submitted).toBeTruthy();
  await page.reload();
  await expect(page.getByText(/Writing step done/)).toBeVisible();
});

test("words: reloading in the middle of the quiz counts as a round and gives new questions", async ({ page }) => {
  await signInAs(page);
  await page.goto("/b1/1/words");
  await page.getByRole("button", { name: /start the quiz/ }).click();
  const first = await page.locator(".qcard .prompt").innerText();
  await page.reload();
  await expect.poll(async () => (await read(page, "QD-AZIZ:words-u1")).rounds.length).toBe(1);
  await page.getByRole("button", { name: /start the quiz/ }).click();
  await expect(page.locator(".qcard .prompt")).not.toHaveText(first);
});

test("supervisor: sending a sentence back un-passes the Words step", async ({ page }) => {
  const st = { ms: 60000, keys: 60, dels: 4, big: 0, maxBig: 0, pastes: 0, leaves: 0, sittings: 1, events: [] };
  await signInAs(page, "QD-SUPV", undefined, {
    "QD-AZIZ:progress": { units: { 1: { words: { ...pass, score: 9 } } }, reviews: {} },
    "QD-AZIZ:words-u1": { rounds: [{ score: 9, at: 1, missed: [] }], sentences: [{ word: "surname", text: "My surname comes from my grandfather.", status: "pending", stats: st, at: 2 }] },
  });
  await page.goto("/supervisor");
  await page.getByRole("tab", { name: /Aziz/ }).click();
  await page.getByRole("button", { name: /Unit 1 Words/ }).click();
  await page.getByRole("button", { name: /Write it again/ }).click();
  expect((await read(page, "QD-AZIZ:progress")).units[1].words.passed).toBe(false);
});

test("supervisor: a writing sent again after 'write again' comes back to Needs checking", async ({ page }) => {
  const st = { ms: 20 * 60000, keys: 900, dels: 40, big: 0, maxBig: 0, pastes: 0, leaves: 0, sittings: 1, events: [] };
  await signInAs(page, "QD-SUPV", undefined, {
    "QD-AZIZ:progress": { units: { 1: { writing: pass } }, reviews: {} },
    "QD-AZIZ:writing-u1": { text: "First text", stats: st, submitted: { at: 100, words: 120, flags: [], line: "" } },
  });
  await page.goto("/supervisor");
  await page.getByRole("tab", { name: /Aziz/ }).click();
  await page.locator(".needs li", { hasText: "Unit 1 Writing" }).getByRole("button", { name: /Checked, OK/ }).click();
  await expect(page.locator(".needs li", { hasText: "Unit 1 Writing" })).toHaveCount(0);
  // the student is sent back and sends a new text
  await page.evaluate(() => localStorage.setItem("qd:QD-AZIZ:writing-u1", JSON.stringify({ text: "Second text", stats: null, submitted: { at: 200, words: 130, flags: [], line: "" } })));
  await page.reload();
  await page.getByRole("tab", { name: /Aziz/ }).click();
  await expect(page.locator(".needs li", { hasText: "Unit 1 Writing" })).toHaveCount(1);
});

test("listening: a wrong round shows only the count, not which answers were right", async ({ page }) => {
  await signInAs(page, "QD-AZIZ", undefined, { "QD-AZIZ:listen-u1": { seg: [[0, 310]], duration: 360, pct: 86.1, plays: 1, rounds: [] } });
  await page.route("**/*.mp3", r => r.abort());
  await page.goto("/b1/1/listen");
  const qs = u.listen!.questions;
  await page.getByRole("button", { name: qs[0].options[0], exact: true }).click();
  for (const q of qs.slice(1)) await page.getByRole("button", { name: q.options[1], exact: true }).click();
  await page.getByRole("button", { name: /Check answers/ }).click();
  await expect(page.getByText(new RegExp(`1/${qs.length} right`))).toBeVisible();
  await expect(page.locator(".opt.ok, .opt.bad")).toHaveCount(0);
});
