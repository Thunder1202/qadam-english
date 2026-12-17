import type { Me } from "./auth";
import { canAccess } from "./data";
import { hashCode, newCode } from "./codes";
import type { Q } from "./db";

export interface StudentRow { id: number; name: string; telegram: boolean; pending: { id: string; ua: string; at: string }[] }

export async function listStudents(q: Q, me: Me): Promise<StudentRow[]> {
  if (me.role !== "supervisor") return [];
  const r = await q(`select p.id, p.name, p.tg_id is not null telegram,
      coalesce(json_agg(json_build_object('id', d.id, 'ua', d.ua, 'at', d.created_at) order by d.created_at)
        filter (where d.id is not null), '[]') pending
    from web.people p left join web.devices d on d.person_id = p.id and d.status = 'pending' and d.created_at > now() - interval '1 day'
    where p.role = 'student' and ($1 or p.supervisor_id = $2)
    group by p.id order by p.id`, [me.seesAll, me.id]);
  return r.rows;
}

/** Makes a code that no one has yet. The code is returned once and only its hash is kept. */
async function freshCode(q: Q): Promise<string> {
  for (;;) {
    const c = newCode();
    if (!(await q(`select 1 from web.people where code_hash = $1`, [hashCode(c)])).rowCount) return c;
  }
}

export async function addStudent(q: Q, me: Me, name: string): Promise<{ person: { id: number; name: string }; code: string }> {
  if (me.role !== "supervisor") throw new Error("only a Supervisor can add students");
  const code = await freshCode(q);
  const r = await q(`insert into web.people (name, role, code_hash, supervisor_id) values ($1, 'student', $2, $3) returning id, name`,
    [name.trim().slice(0, 40), hashCode(code), me.id]);
  return { person: r.rows[0], code };
}

/** A new code for one of my students. The old code stops working at once; progress and Telegram stay. */
export async function newCodeFor(q: Q, me: Me, personId: number): Promise<string | null> {
  if (me.role !== "supervisor" || me.id === personId || !(await canAccess(q, me, personId))) return null;
  const code = await freshCode(q);
  await q(`update web.people set code_hash = $2 where id = $1`, [personId, hashCode(code)]);
  return code;
}
