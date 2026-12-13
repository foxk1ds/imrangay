// "Download my data": only the signed-in person's rows, every page of them, and never an incomplete file.
import { collectMyData } from '../src/exportData';
let pass = 0, fail = 0;
const ok = (n: string, c: boolean) => { if (c) pass++; else { fail++; console.log('FAIL', n); } };
const ME = 'p-me', OTHER = 'p-other';
const calls: { table: string; col: string; val: string }[] = [];
let broken = '';
const rows: Record<string, any[]> = {
  profiles: [{ id: ME, clerk_id: 'user_me', display_name: 'Me' }, { id: OTHER, clerk_id: 'user_o', display_name: 'Other' }],
  user_state: [{ profile_id: ME, data: { xp: 5 } }, { profile_id: OTHER, data: { xp: 9 } }],
  submissions: [...Array.from({ length: 1203 }, (_, i) => ({ id: i, student_id: ME, body: 'mine ' + i, recording_path: i === 0 ? 'user_me/a.webm' : null })), { id: 9999, student_id: OTHER, body: 'SECRET' }],
  classes: [{ id: 1, teacher_id: ME, name: 'My class', code: 'ABCDEFGH' }]
};
const sb: any = { from(table: string) {
  let list = rows[table] || [];
  const q: any = {
    select: () => q, order: () => q,
    eq: (col: string, val: string) => { calls.push({ table, col, val }); list = list.filter(x => x[col] === val); return q; },
    maybeSingle: async () => ({ data: list[0] || null, error: null }),
    range: async (a: number, b: number) => table === broken ? { data: null, error: { message: 'boom' } } : { data: list.slice(a, b + 1), error: null }
  };
  return q;
} };
const out: any = await collectMyData(sb, 'user_me', new Date('2026-12-13T00:00:00Z'));
const text = JSON.stringify(out);
ok('every table is limited to the signed-in person', new Set(calls.map(c => c.table)).size === 8 && calls.every(c => c.val === ME || (c.table === 'profiles' && c.val === 'user_me')));
ok('nobody else is in the file', !/SECRET|Other|p-other/.test(text));
ok('all pages are read', out.homework.length === 1203);
ok('storage path is not exposed, the recording is mentioned', !text.includes('user_me/a.webm') && out.homework[0].has_voice_recording === true && out.homework[1].has_voice_recording === false);
ok('progress and classes are there', out.progress.data.xp === 5 && out.classes_i_teach.length === 1);
broken = 'test_attempts';
ok('one failed part means no file', await collectMyData(sb, 'user_me').then(() => false, () => true));
console.log(`export: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
