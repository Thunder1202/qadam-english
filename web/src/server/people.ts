import type { Me } from "./auth";
import { canAccess } from "./data";
import { hashCode, newCode } from "./codes";
import type { Q } from "./db";

export interface StudentRow { id: number; name: string; telegram: boolean; tutor: number | null; pending: { id: string; ua: string; at: string }[] }

export async function listStudents(q: Q, me: Me): Promise<StudentRow[]> {
  if (me.role !== "supervisor") return [];
  const r = await q(`select p.id, p.name, p.tg_id is not null telegram, p.supervisor_id tutor,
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

/* ---------- tutors (Supervisors) and whose student is whose ----------
   Someone the owner approves in the bot as a student may have no tutor yet. Any Supervisor can take such a student;
   a Supervisor can let one of theirs go; the owner (sees_all) can move any student to any Supervisor. */

export interface Named { id: number; name: string }

/** Students with no tutor yet (any Supervisor sees these names, to take one). */
export async function listFreeStudents(q: Q, me: Me): Promise<Named[]> {
  if (me.role !== "supervisor") return [];
  return (await q(`select id, name from web.people where role = 'student' and supervisor_id is null order by id`)).rows;
}

/** The Supervisors a student can be given to: only the owner needs the list. */
export async function listTutors(q: Q, me: Me): Promise<Named[]> {
  if (me.role !== "supervisor" || !me.seesAll) return [];
  return (await q(`select id, name from web.people where role = 'supervisor' order by sees_all desc, id`)).rows;
}

/** Makes a student with no tutor mine. False when someone else was quicker or it isn't a free student. */
export async function takeStudent(q: Q, me: Me, studentId: number): Promise<boolean> {
  if (me.role !== "supervisor") return false;
  const r = await q(`update web.people set supervisor_id = $2 where id = $1 and role = 'student' and supervisor_id is null`, [studentId, me.id]);
  return (r.rowCount ?? 0) > 0;
}

/** Gives a student to a tutor (null = nobody). The owner: any student, any Supervisor. A tutor: only "let my student go". */
export async function setTutor(q: Q, me: Me, studentId: number, tutorId: number | null): Promise<boolean> {
  if (me.role !== "supervisor") return false;
  if (!me.seesAll) {
    if (tutorId !== null) return false;
    const r = await q(`update web.people set supervisor_id = null where id = $1 and role = 'student' and supervisor_id = $2`, [studentId, me.id]);
    return (r.rowCount ?? 0) > 0;
  }
  if (tutorId !== null && !(await q(`select 1 from web.people where id = $1 and role = 'supervisor'`, [tutorId])).rowCount) return false;
  const r = await q(`update web.people set supervisor_id = $2 where id = $1 and role = 'student'`, [studentId, tutorId]);
  return (r.rowCount ?? 0) > 0;
}

/** A new code for myself, for another phone or computer. The old code stops working. Signing in with it still needs
    a Yes in Telegram (or the Supervisor), so a code someone else sees is not enough. */
export async function newOwnCode(q: Q, me: Me): Promise<string> {
  const code = await freshCode(q);
  await q(`update web.people set code_hash = $2 where id = $1`, [me.id, hashCode(code)]);
  return code;
}
