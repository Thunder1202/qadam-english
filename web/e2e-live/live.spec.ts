import { test, expect, type Browser, type Page } from "@playwright/test";
import pg from "pg";
import crypto from "node:crypto";

const url = process.env.TEST_DATABASE_URL!;
const tag = "E" + Date.now().toString(36).toUpperCase();
const hash = (c: string) => crypto.createHash("sha256").update("qadam-code:" + c.replace(/\s+/g, "").toUpperCase()).digest("hex");
let db: pg.Client;
const SUP = `${tag}-SUP`, KID = `${tag}-KID`;
let supId = 0, kidId = 0;

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url }); await db.connect();
  supId = (await db.query(`insert into web.people (name, role, code_hash) values ($1, 'supervisor', $2) returning id`, [`${tag} Sup`, hash(SUP)])).rows[0].id;
  kidId = (await db.query(`insert into web.people (name, role, code_hash, supervisor_id) values ($1, 'student', $2, $3) returning id`, [`${tag} Kid`, hash(KID), supId])).rows[0].id;
});
test.afterAll(async () => {
  await db.query(`delete from web.people where name like $1`, [`${tag}%`]);
  await db.end();
});

async function signIn(page: Page, code: string) {
  await page.goto("/");
  await page.getByLabel(/Your code/).fill(code);
  await page.getByRole("button", { name: /^Sign in · Kirish/ }).click();
  await page.locator("#code-err, .signin .form").first().waitFor();
}
/** Stands in for tapping ✅ Yes in Telegram. */
const telegramYes = async (personId: number) =>
  db.query(`update web.devices set status = 'ok', decided_by = 'telegram' where person_id = $1 and status = 'pending'`, [personId]);
const newPhone = async (b: Browser) => (await b.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true })).newPage();

test("live: sign in, Supervisor approves, progress follows the student to another phone", async ({ browser }) => {
  // a wrong code
  const kid1 = await newPhone(browser);
  await signIn(kid1, "QD-NOPE99");
  await expect(kid1.locator("#code-err")).toContainText("Code not found");

  // the student on phone 1: waits for approval, and nothing can be read meanwhile
  await signIn(kid1, KID.toLowerCase());
  await expect(kid1.getByRole("heading", { name: "Check Telegram" })).toBeVisible();
  expect((await kid1.request.get("/api/data")).status()).toBe(403);

  // the Supervisor signs in (confirmed in Telegram) and approves the student's phone
  const sup = await newPhone(browser);
  await signIn(sup, SUP);
  await telegramYes(supId);
  await expect(sup).toHaveURL(/\/supervisor/, { timeout: 15_000 });
  await expect(sup.getByText(/is signing in on a new/)).toBeVisible({ timeout: 15_000 });
  await sup.getByRole("button", { name: /Approve/ }).click();

  // phone 1 opens by itself
  await expect(kid1).toHaveURL(/\/home/, { timeout: 15_000 });

  // the student answers one grammar question on phone 1 → saved online
  await kid1.goto("/b1/1/practice");
  const box = kid1.getByRole("textbox").first();
  await box.waitFor();
  await box.fill("xx");
  await kid1.getByRole("button", { name: /^Check/ }).click();
  await expect.poll(async () => (await db.query(`select count(*)::int n from web.kv where person_id = $1 and key = 'grammar-u1'`, [kidId])).rows[0].n, { timeout: 10_000 }).toBe(1);
  const saved = (await db.query(`select value from web.kv where person_id = $1 and key = 'grammar-u1'`, [kidId])).rows[0].value;

  // phone 2: same student, confirmed in Telegram → the same answers are there
  const kid2 = await newPhone(browser);
  await signIn(kid2, KID);
  await telegramYes(kidId);
  await expect(kid2).toHaveURL(/\/home/, { timeout: 15_000 });
  const onPhone2 = await kid2.evaluate(k => JSON.parse(localStorage.getItem(k) ?? "null"), `qd:P${kidId}:grammar-u1`);
  expect(onPhone2).toEqual(saved);

  // the Supervisor sees the student's tab
  await sup.reload();
  await expect(sup.getByRole("tab", { name: new RegExp(`${tag} Kid`) })).toBeVisible();

  // New code: the old one stops working
  sup.on("dialog", d => void d.accept());
  await sup.getByRole("button", { name: /New code for/ }).click();
  await expect(sup.getByText(/code: QD-/)).toBeVisible();
  const kid3 = await newPhone(browser);
  await signIn(kid3, KID);
  await expect(kid3.locator("#code-err")).toContainText("Code not found");

  // signing out on phone 2 clears that phone and forgets it on the server
  await kid2.getByRole("button", { name: /Sign out/ }).last().click();
  await expect(kid2).toHaveURL(/\/$/);
  expect(await kid2.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith("qd:P")).length)).toBe(0);
});

test("live: Add a student gives a code that works once approved", async ({ browser }) => {
  const sup = await newPhone(browser);
  await signIn(sup, SUP);
  await telegramYes(supId);
  await expect(sup).toHaveURL(/\/supervisor/, { timeout: 15_000 });
  await sup.getByPlaceholder("New studentʼs name").fill(`${tag} Newkid`);
  await sup.getByRole("button", { name: "Add a student" }).click();
  const code = (await sup.locator("text=/QD-[A-Z0-9]{6}/").first().innerText()).match(/QD-[A-Z0-9]{6}/)![0];
  const kid = await newPhone(browser);
  await signIn(kid, code);
  await expect(kid.getByText(/Supervisor will approve/)).toBeVisible();
  await expect(sup.getByText(/Newkid.*is signing in|is signing in/)).toBeVisible({ timeout: 20_000 });
  await sup.getByRole("button", { name: /Approve/ }).click();
  await expect(kid).toHaveURL(/\/home/, { timeout: 15_000 });
});

test("live: a phone that still has the old demo sign-in is sent to the real sign-in", async ({ browser }) => {
  const p = await newPhone(browser);
  await p.goto("/");
  await p.evaluate(() => {
    localStorage.setItem("qd:user", JSON.stringify({ code: "QD-AZIZ", role: "student", name: "Aziz" }));
    localStorage.setItem("qd:QD-AZIZ:progress", JSON.stringify({ units: {}, reviews: {} }));
  });
  await p.goto("/home");
  await expect(p).toHaveURL(/\/$/, { timeout: 10_000 });
  await expect(p.getByLabel(/Your code/)).toBeVisible();
  expect(await p.evaluate(() => localStorage.getItem("qd:user"))).toBeNull();
});

test("live: Sign in with Telegram — the bot makes a waiting sign-in, Yes opens the site, no code typed", async ({ browser }) => {
  const p = await newPhone(browser);
  await p.goto("/");
  await p.evaluate(() => { (window as unknown as { open: (u: string) => null }).open = (u: string) => { (window as unknown as { __opened: string }).__opened = u; return null; }; });
  await p.getByRole("button", { name: /Sign in with Telegram/ }).click();
  await expect(p.getByText(/Tap Start/)).toBeVisible();
  const opened = await p.evaluate(() => (window as unknown as { __opened: string }).__opened);
  expect(opened).toMatch(/^https:\/\/t\.me\/qadam_test_bot\?start=w_[A-Za-z0-9_-]{43}$/);
  // the bot's part: the student tapped Start, so a waiting sign-in is made for them; then they tap ✅ Yes
  const hex = Buffer.from(new URL(opened).searchParams.get("start")!.slice(2), "base64url").toString("hex");
  await db.query(`insert into web.devices (token_hash, person_id, status, ua) values ($1, $2, 'pending', 'Sign in with Telegram')`, [hex, kidId]);
  await telegramYes(kidId);
  await expect(p).toHaveURL(/\/home/, { timeout: 15_000 });
});

test("live: a tutor takes a student who has no tutor yet, and can let them go", async ({ browser }) => {
  const free = (await db.query(`insert into web.people (name, role, code_hash) values ($1, 'student', $2) returning id`, [`${tag} Free`, hash(`${tag}-FREE`)])).rows[0].id;
  const sup = await newPhone(browser);
  await signIn(sup, SUP);
  await telegramYes(supId);
  await expect(sup).toHaveURL(/\/supervisor/, { timeout: 15_000 });
  const panel = sup.getByRole("region", { name: "Tutors" });
  const row = panel.getByRole("listitem").filter({ hasText: `${tag} Free` });
  await expect(row).toBeVisible({ timeout: 15_000 });
  await row.getByRole("button", { name: /Take/ }).click();
  await expect(panel.getByRole("status")).toContainText("is your student now");
  await expect(row).toHaveCount(0);
  const tab = sup.getByRole("tab", { name: new RegExp(`${tag} Free`) });
  await expect(tab).toBeVisible();
  expect((await db.query(`select supervisor_id from web.people where id = $1`, [free])).rows[0].supervisor_id).toBe(supId);
  await tab.click();
  sup.once("dialog", d => void d.accept());
  await panel.getByRole("button", { name: `Let ${tag} Free go` }).click();
  await expect(tab).toHaveCount(0, { timeout: 15_000 });
  expect((await db.query(`select supervisor_id from web.people where id = $1`, [free])).rows[0].supervisor_id).toBeNull();
});

test("live: a signed-in student gets a code on the home page, and it works on another phone (after a Yes)", async ({ browser }) => {
  const kid = (await db.query(`insert into web.people (name, role, code_hash, supervisor_id) values ($1, 'student', $2, $3) returning id`, [`${tag} Coder`, hash(`${tag}-CODER`), supId])).rows[0].id;
  const p1 = await newPhone(browser);
  await signIn(p1, `${tag}-CODER`);
  await telegramYes(kid);
  await expect(p1).toHaveURL(/\/home/, { timeout: 15_000 });
  const panel = p1.getByRole("region", { name: "Code for another device" });
  await expect(panel).toContainText("/code");
  p1.once("dialog", d => void d.accept());
  await panel.getByRole("button", { name: /Get my code/ }).click();
  const shown = await panel.getByRole("status").locator("span").first().textContent();
  expect(shown).toMatch(/^QD-[A-Z0-9]{6}$/);
  // the old code no longer works; the new one does, after a Yes
  const p2 = await newPhone(browser);
  await signIn(p2, `${tag}-CODER`);
  await expect(p2.locator("#code-err")).toContainText("Code not found");
  await signIn(p2, shown!);
  await expect(p2.getByRole("heading", { name: "Check Telegram" })).toBeVisible();
  await telegramYes(kid);
  await expect(p2).toHaveURL(/\/home/, { timeout: 15_000 });
});

test("live: the sign-in page tells people they can get a code from the bot", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(/No code\? Send/)).toContainText("/code");
});
