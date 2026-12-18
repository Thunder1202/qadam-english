// @vitest-environment node
/* Runs against a real Neon TEST branch with the website's own login:
     TEST_DATABASE_URL=... npx vitest run src/server     (skipped without it) */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import pg from "pg";
import { hashCode } from "./codes";
import { startSignIn, whoAmI, decideLogin, signOutDevice, telegramSignIn } from "./auth";
import { getAll, putKey, canAccess } from "./data";
import { listStudents, addStudent, newCodeFor, listFreeStudents, listTutors, takeStudent, setTutor } from "./people";
import type { Q } from "./db";

const url = process.env.TEST_DATABASE_URL;
const tag = "T" + Date.now().toString(36);
let pool: pg.Pool, q: Q;
const ids: number[] = [];
async function person(name: string, role: "student" | "supervisor", code: string, extra: { sup?: number; tg?: number; all?: boolean } = {}) {
  const r = await q(`insert into web.people (name, role, code_hash, supervisor_id, tg_id, sees_all) values ($1,$2,$3,$4,$5,$6) returning id`,
    [`${tag} ${name}`, role, hashCode(code), extra.sup ?? null, extra.tg ?? null, extra.all ?? false]);
  ids.push(r.rows[0].id);
  return r.rows[0].id as number;
}

describe.skipIf(!url)("server against the Neon test branch", () => {
  let sup = 0, other = 0, kid = 0, kid2 = 0, owner = 0;
  beforeAll(async () => {
    pool = new pg.Pool({ connectionString: url, max: 2 });
    q = (text, params) => pool.query(text, params as unknown[]);
    sup = await person("Sup", "supervisor", `${tag}-SUP`, { tg: 111 });
    other = await person("OtherSup", "supervisor", `${tag}-OSUP`, { tg: 112 });
    owner = await person("Owner", "supervisor", `${tag}-OWN`, { tg: 113, all: true });
    kid = await person("Kid", "student", `${tag}-KID`, { sup, tg: 222 });
    kid2 = await person("Kid2", "student", `${tag}-KID2`, { sup: other });
  });
  afterAll(async () => {
    if (ids.length) await q(`delete from web.people where id = any($1)`, [ids]);
    await q(`delete from web.failed_signins where ip like $1`, [`${tag}%`]);
    await pool.end();
  });

  it("Telegram Mini App sign-in: a known Telegram account is signed in straight away; an unknown one is not", async () => {
    const r = await telegramSignIn(q, 222, "Telegram iPhone");
    expect(r?.person.id).toBe(kid);
    const me = await whoAmI(q, r!.token);
    expect(me?.status).toBe("ok");
    expect(await telegramSignIn(q, 99999999, "x")).toBeNull();
  });
  it("Telegram sign-in prefers the Supervisor row when one account is both", async () => {
    const both = await person("Both", "student", `${tag}-BOTHK`, { tg: 113 });
    expect(both).toBeGreaterThan(0);
    const r = await telegramSignIn(q, 113, "x");
    expect(r?.person.id).toBe(owner);
  });

  it("a wrong code is refused and counted", async () => {
    const r = await startSignIn(q, "nope", `${tag}-ip1`, "ua");
    expect(r).toEqual({ ok: false, reason: "bad" });
  });

  it("after 10 wrong codes from one address, even a right code waits", async () => {
    for (let i = 0; i < 10; i++) await startSignIn(q, "nope" + i, `${tag}-ip2`, "ua");
    expect(await startSignIn(q, `${tag}-KID`, `${tag}-ip2`, "ua")).toEqual({ ok: false, reason: "slow" });
  });

  it("a right code makes a PENDING phone that can't read anything until Yes", async () => {
    const r = await startSignIn(q, ` ${tag.toLowerCase()}-kid `, `${tag}-ip3`, "ua");
    if (!r.ok) throw new Error("expected ok");
    expect(r.person).toMatchObject({ id: kid, role: "student" });
    expect(r.telegram).toBe(true);
    const me = await whoAmI(q, r.token);
    expect(me?.status).toBe("pending");
  });

  it("Yes in Telegram turns the phone on; No blocks it", async () => {
    const a = await startSignIn(q, `${tag}-KID`, `${tag}-ip4`, "ua");
    const b = await startSignIn(q, `${tag}-KID`, `${tag}-ip4`, "ua");
    if (!a.ok || !b.ok) throw new Error("expected ok");
    await decideLogin(q, a.loginId, true, "telegram");
    await decideLogin(q, b.loginId, false, "telegram");
    expect((await whoAmI(q, a.token))?.status).toBe("ok");
    expect((await whoAmI(q, b.token))?.status).toBe("denied");
  });

  it("a decided login can't be flipped later (a No stays No)", async () => {
    const a = await startSignIn(q, `${tag}-KID`, `${tag}-ip5`, "ua");
    if (!a.ok) throw new Error("expected ok");
    await decideLogin(q, a.loginId, false, "telegram");
    expect(await decideLogin(q, a.loginId, true, "telegram")).toBe(false);
    expect((await whoAmI(q, a.token))?.status).toBe("denied");
  });

  it("signing out forgets the phone", async () => {
    const a = await startSignIn(q, `${tag}-KID`, `${tag}-ip6`, "ua");
    if (!a.ok) throw new Error("expected ok");
    await signOutDevice(q, a.token);
    expect(await whoAmI(q, a.token)).toBeNull();
  });

  it("progress is saved per person and read back on another phone", async () => {
    await putKey(q, kid, "progress", { units: { 1: { grammar: { passed: true } } } });
    await putKey(q, kid, "progress", { units: { 1: { grammar: { passed: true }, words: { passed: true } } } });
    const all = await getAll(q, kid);
    expect(all.progress).toEqual({ units: { 1: { grammar: { passed: true }, words: { passed: true } } } });
  });

  it("who may read whose data", async () => {
    const me = (id: number, role: "student" | "supervisor", seesAll = false) => ({ id, role, seesAll, name: "", supervisorId: null });
    expect(await canAccess(q, me(kid, "student"), kid)).toBe(true);
    expect(await canAccess(q, me(kid, "student"), kid2)).toBe(false);
    expect(await canAccess(q, me(sup, "supervisor"), kid)).toBe(true);
    expect(await canAccess(q, me(sup, "supervisor"), kid2)).toBe(false);
    expect(await canAccess(q, me(other, "supervisor"), kid)).toBe(false);
    expect(await canAccess(q, me(owner, "supervisor", true), kid2)).toBe(true);
  });

  it("a Supervisor adds a student: gets the code once, the student can sign in with it", async () => {
    const meSup = { id: sup, role: "supervisor" as const, seesAll: false, name: "", supervisorId: null };
    const { person: p, code } = await addStudent(q, meSup, `${tag} New`);
    ids.push(p.id);
    expect(code).toMatch(/^QD-/);
    const r = await startSignIn(q, code, `${tag}-ip7`, "ua");
    expect(r.ok && r.person.id).toBe(p.id);
    expect(r.ok && r.telegram).toBe(false); // has not opened the bot yet
    const list = await listStudents(q, meSup);
    expect(list.map(s => s.id)).toEqual(expect.arrayContaining([kid, p.id]));
    expect(list.map(s => s.id)).not.toContain(kid2);
    expect(list.find(s => s.id === p.id)?.pending).toHaveLength(1);
  });

  it("New code: the old code stops working, progress stays", async () => {
    const meSup = { id: sup, role: "supervisor" as const, seesAll: false, name: "", supervisorId: null };
    const code = await newCodeFor(q, meSup, kid);
    expect(code).toMatch(/^QD-/);
    expect(await startSignIn(q, `${tag}-KID`, `${tag}-ip8`, "ua")).toEqual({ ok: false, reason: "bad" });
    expect((await startSignIn(q, code!, `${tag}-ip8`, "ua")).ok).toBe(true);
    expect((await getAll(q, kid)).progress).toBeTruthy();
    expect(await newCodeFor(q, { ...meSup, id: other }, kid)).toBeNull(); // not their student
  });

  it("tutors: take a student with no tutor, let one go; the owner moves anyone; nobody else can", async () => {
    const meSup = { id: sup, role: "supervisor" as const, seesAll: false, name: "", supervisorId: null };
    const meOther = { ...meSup, id: other };
    const meOwner = { ...meSup, id: owner, seesAll: true };
    const meKid = { id: kid, role: "student" as const, seesAll: false, name: "", supervisorId: sup };
    const free = await person("Free", "student", `${tag}-FREE`, { tg: 333 });
    expect((await listFreeStudents(q, meSup)).map(s => s.id)).toContain(free);
    expect(await listFreeStudents(q, meKid)).toEqual([]);
    expect(await canAccess(q, meSup, free)).toBe(false);
    expect(await takeStudent(q, meKid, free)).toBe(false);           // a student can't take anyone
    expect(await takeStudent(q, meSup, free)).toBe(true);
    expect(await takeStudent(q, meOther, free)).toBe(false);         // already taken
    expect(await canAccess(q, meSup, free)).toBe(true);
    expect((await listStudents(q, meSup)).find(s => s.id === free)?.tutor).toBe(sup);
    expect(await takeStudent(q, meSup, kid2)).toBe(false);           // someone else's student is not free
    expect(await setTutor(q, meOther, free, null)).toBe(false);      // not their student
    expect(await setTutor(q, meSup, free, other)).toBe(false);       // a tutor can't hand a student to someone
    expect(await setTutor(q, meSup, free, null)).toBe(true);         // let go
    expect(await canAccess(q, meSup, free)).toBe(false);
    expect(await listTutors(q, meSup)).toEqual([]);                  // only the owner gets the tutors list
    expect((await listTutors(q, meOwner)).map(t => t.id)).toEqual(expect.arrayContaining([sup, other, owner]));
    expect(await setTutor(q, meOwner, free, other)).toBe(true);
    expect(await canAccess(q, meOther, free)).toBe(true);
    expect(await setTutor(q, meOwner, free, kid)).toBe(false);       // a student can't be a tutor
    expect(await setTutor(q, meOwner, sup, other)).toBe(false);      // a Supervisor can't be made someone's student
  });
});
