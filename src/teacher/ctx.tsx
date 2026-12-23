// LEVEL UP · one shared copy of the teacher's school data for every page of the cabinet: classes, students, homework and handed-in
// work, read from Supabase under Row Level Security with the teacher's own Clerk token. One reader, so the menu, the overview, the
// homework list and the review queue always show the same numbers.
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useApp, useAutoRefresh, useSessionIfClerk } from '../app';
import { cloudClient, ensureProfile } from '../cloud';
import { friendly, listAssignments, listClasses, listMembers, listWorks, myProfileId, syncRole } from '../school';
import type { SchoolClass } from '../school';
import { newWorks, taskRows, teacherPrefs, totals, works, type SchoolRows, type TaskRow, type Totals, type Work } from './data';

export interface School { sb: any; pid: string; d: SchoolRows | null; old: SchoolRows | null; rows: TaskRow[]; list: Work[]; sum: Totals | null; err: string; reload: () => Promise<void> }
const NONE: School = { sb: null, pid: '', d: null, old: null, rows: [], list: [], sum: null, err: '', reload: async () => undefined };
const Ctx = createContext<School>(NONE);
export const useSchool = () => useContext(Ctx);
/** Classes changed something: the shared copy is read again. */
export const schoolChanged = () => { window.dispatchEvent(new Event('levelup-school')); };

async function rowsOf(sb: any, classes: SchoolClass[]): Promise<SchoolRows> {
  const members = (await Promise.all(classes.map(async c => (await listMembers(sb, c.id)).map(m => ({ ...m, class_id: c.id }))))).flat();
  const tasks = await listAssignments(sb, classes.map(c => c.id));
  return { classes, members, tasks, subs: await listWorks(sb, tasks.map(t => t.id)) };
}
const LIVE_PAGES = ['home', 'homework', 'reviews', 'speaking', 'database'];

/** Always the same component, also while `on` is false. After every reload a teacher is a "Student" until Clerk confirms the role; if
 *  the wrapper changed its type at that moment, React would build the whole page again and everything inside would be closed once. */
export function SchoolProvider({ on, children }: { on: boolean; children: React.ReactNode }) {
  const { me, d: send, tab } = useApp(), { session } = useSessionIfClerk();
  const [link, setLink] = useState<{ sb: any; pid: string } | null>(null);
  const [d, setD] = useState<SchoolRows | null>(null), [old, setOld] = useState<SchoolRows | null>(null), [err, setErr] = useState('');
  const live = useRef(true), turn = useRef(0), seen = useRef<Map<string, string> | null>(null), prefs = useRef(teacherPrefs(me.tprefs));
  prefs.current = teacherPrefs(me.tprefs);
  useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);

  const read = useCallback(async (sb: any, pid: string, full: boolean) => {
    const n = ++turn.current, mine = (await listClasses(sb)).filter(c => c.teacher_id === pid);
    const now = await rowsOf(sb, mine.filter(c => !c.archived)), past = full ? await rowsOf(sb, mine.filter(c => c.archived)) : null;
    if (!live.current || n !== turn.current) return; // a newer read has already answered
    setD(now); if (past) setOld(past); setErr('');
    const list = works(now), fresh = seen.current ? newWorks(seen.current, list) : [];
    if (fresh.length && prefs.current.notify) send({ type: 'notice', kind: 'good', text: fresh.length === 1 ? `New work handed in: ${fresh[0].student}, ${fresh[0].task.title}` : `New works handed in: ${fresh.length}` });
    seen.current = new Map(list.map(w => [w.sub.id, w.sub.submitted_at]));
  }, [send]);

  const connect = useCallback(async () => {
    if (!session || !on) return;
    const sb = await cloudClient(async () => await session.getToken()); if (!sb) return;
    await ensureProfile(sb, { id: me.id, clerkId: me.clerkId, name: me.name, level: me.level, placed: me.placed });
    try { await syncRole(sb); } catch { /* the role set by the administrator stays */ }
    const pid = await myProfileId(sb, me.clerkId || ''); if (!live.current) return;
    setLink({ sb, pid }); await read(sb, pid, true);
  }, [on, session && session.id, me.clerkId, read]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!on) { turn.current++; seen.current = null; setLink(null); setD(null); setOld(null); setErr(''); } }, [on]); // no longer a teacher: nothing of the classes stays
  useEffect(() => { connect().catch(e => { if (live.current) setErr(friendly(e)); }); }, [connect]);

  const reload = useCallback(async () => { try { if (link) await read(link.sb, link.pid, true); else await connect(); } catch (e) { if (live.current) setErr(friendly(e)); } }, [link, read, connect]);
  useEffect(() => { const f = () => { void reload(); }; window.addEventListener('levelup-school', f); return () => window.removeEventListener('levelup-school', f); }, [reload]);
  // often on the teacher's own pages, seldom elsewhere: there the number in the menu is enough
  useAutoRefresh(async () => { if (link) await read(link.sb, link.pid, false); }, on && !!link && !!d, LIVE_PAGES.includes(tab) ? 8000 : 30000);

  const value = useMemo<School>(() => !on ? NONE : ({ sb: link ? link.sb : null, pid: link ? link.pid : '', d, old, rows: d ? taskRows(d) : [], list: d ? works(d) : [], sum: d ? totals(d) : null, err, reload }), [on, link, d, old, err, reload]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
