import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers";

const stats = (o = {}) => ({ ms: 25 * 60000, keys: 1400, dels: 60, big: 0, maxBig: 0, pastes: 0, leaves: 0, sittings: 2,
  events: [{ t: 0, text: "Hi" }, { t: 3000, text: "Hi Sam," }, { t: 6000, text: "Hi Sam, my name is Aziz." }], ...o });
const pass = (o = {}) => ({ passed: true, score: 9, total: 10, tries: 1, at: Date.now(), ...o });

const azizData = {
  "QD-AZIZ:progress": { units: { 1: { grammar: pass({ score: 45, total: 48 }), words: pass({ tries: 2 }), listen: pass({ score: 3, total: 3 }), writing: pass({ score: 140, total: 100, detail: { flags: ["tried to paste 2×"] } }) } }, reviews: {} },
  "QD-AZIZ:words-u1": { rounds: [{ score: 7, at: 1, missed: ["inherit", "ancestor", "surname"] }, { score: 9, at: 2, missed: ["surname"] }],
    sentences: [{ word: "surname", text: "My surname comes from my grandfather Karim.", status: "pending", stats: stats({ ms: 60000, keys: 50, dels: 3 }), at: 3 }] },
  "QD-AZIZ:writing-u1": { text: "Hi Sam, my name is Aziz.", stats: stats({ pastes: 2 }), submitted: { at: 4, words: 140, flags: ["tried to paste 2×"], line: "25 min active" } },
};

test("a student code cannot open /supervisor", async ({ page }) => {
  await signInAs(page, "QD-AZIZ");
  await page.goto("/supervisor");
  await expect(page).toHaveURL(/\/home$/);
});

test.describe("as Supervisor", () => {
  test.beforeEach(async ({ page }) => {
    await signInAs(page, "QD-SUPV", undefined, azizData);
    await page.goto("/supervisor");
    await page.getByRole("tab", { name: /Aziz/ }).click();
  });

  test("cell shows a try 2 tag for a pass on the second round", async ({ page }) => {
    await expect(page.getByRole("button", { name: /Unit 1 Words/ })).toContainText("try 2");
  });

  test("writing with a paste flag shows ⚠️ and is in Needs checking; ticking Checked removes it", async ({ page }) => {
    await expect(page.getByRole("button", { name: /Unit 1 Writing/ })).toContainText("⚠️");
    const item = page.locator(".needs li", { hasText: /paste/ });
    await expect(item).toBeVisible();
    await item.getByRole("button", { name: /Checked, OK/ }).click();
    await expect(page.locator(".needs li", { hasText: /paste/ })).toHaveCount(0);
  });

  test("approving a sentence marks it good for the student", async ({ page }) => {
    await page.getByRole("button", { name: /Unit 1 Words/ }).click();
    await page.getByRole("button", { name: /Good sentence/ }).click();
    const rec = await page.evaluate(() => JSON.parse(localStorage.getItem("qd:QD-AZIZ:words-u1")!));
    expect(rec.sentences[0].status).toBe("ok");
  });

  test("the typing replay plays the text to the end", async ({ page }) => {
    await page.getByRole("button", { name: /Unit 1 Writing/ }).click();
    await page.getByRole("button", { name: /Play typing replay/ }).click();
    await expect(page.locator(".replay")).toHaveText("Hi Sam, my name is Aziz.", { timeout: 8000 });
  });
});
