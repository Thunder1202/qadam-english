/* Creates the website's schema and its own locked-down login on one Neon branch.
     node scripts/db-setup.mjs <file with the OWNER connection string> <file to write the WEBSITE connection string to>
   Nothing secret is printed. The website login can use the "web" schema only. */
import fs from "node:fs";
import crypto from "node:crypto";
import pg from "pg";

const [ownerFile, outFile] = process.argv.slice(2);
const ownerUrl = fs.readFileSync(ownerFile, "utf8").trim();
const c = new pg.Client({ connectionString: ownerUrl });
await c.connect();
await c.query(fs.readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8"));
const pass = crypto.randomBytes(24).toString("base64url");
const exists = (await c.query("select 1 from pg_roles where rolname = 'qadam_web'")).rowCount > 0;
await c.query(`${exists ? "alter" : "create"} role qadam_web with login password '${pass}'`);
await c.query(`grant usage on schema web to qadam_web;
  grant select, insert, update, delete on all tables in schema web to qadam_web;
  grant usage, select on all sequences in schema web to qadam_web;
  revoke all on all tables in schema public from qadam_web;
  revoke create on schema public from qadam_web;`);
await c.end();
const u = new URL(ownerUrl);
u.username = "qadam_web"; u.password = pass;
fs.writeFileSync(outFile, u.toString());
console.log(`schema ready; website login ${exists ? "password changed" : "created"}`);
