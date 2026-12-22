// Access rules: staff pages, distrust of browser-saved roles, and what stays on a shared device after sign-out.
import { canOpen, distrustRoles, pickPublic, STAFF_PAGES, type AccessRole } from '../src/access';
let pass = 0, fail = 0;
const ok = (c: boolean, m: string) => { if (c) pass++; else { fail++; console.log('  ✗ ' + m); } };
const ROLES: AccessRole[] = ['Student', 'Teacher', 'Moderator', 'Director', 'Admin'];

// 1. Students never open a staff page
for (const page of Object.keys(STAFF_PAGES)) ok(!canOpen('Student', page), `student must not open ${page}`);
ok(!canOpen('Teacher', 'admin') && !canOpen('Teacher', 'moderation'), 'teacher cannot open admin or moderation');
ok(canOpen('Teacher', 'database') && canOpen('Teacher', 'classes'), 'teacher opens database and classes');
ok(canOpen('Student', 'classes') && !canOpen('Moderator', 'classes'), 'students open Classes (their own view); moderators do not');
ok(!canOpen('Moderator', 'admin') && !canOpen('Moderator', 'database') && canOpen('Moderator', 'moderation'), 'moderator only moderation');
ok(canOpen('Director', 'school') && Object.keys(STAFF_PAGES).every(x => x === 'school' || !canOpen('Director', x)) && !canOpen('Director', 'classes'), 'school administration opens only the school report'); ok(!canOpen('Teacher', 'school') && canOpen('Teacher', 'materials'), 'teacher reviews materials, not the school report');
// homework, reviews and settings are the teacher's own workspace: they show only the classes of the teacher who is signed in
const OWN = ['homework', 'reviews', 'settings'];
for (const page of Object.keys(STAFF_PAGES)) ok(canOpen('Admin', page) !== OWN.includes(page), `admin opens ${page}, except the teacher's own workspace`);
for (const page of OWN) for (const r of ROLES) ok(canOpen(r, page) === (r === 'Teacher'), `${page}: only a teacher, not ${r}`);
for (const r of ROLES) ok(canOpen(r, 'learn') && canOpen(r, 'home'), `${r} opens ordinary pages`);

// 2. A role saved in the browser is not trusted when Clerk is on
const st = (role: AccessRole) => ({ meId: 'u1', users: { u1: { role, name: 'A' }, u2: { role: 'Admin' as AccessRole, name: 'B' } } });
for (const r of ['Teacher', 'Moderator', 'Admin'] as AccessRole[]) {
  ok(distrustRoles(st(r), true).users.u1.role === 'Student', `${r} saved locally starts as Student until Clerk confirms`);
  ok(distrustRoles(st(r), false).users.u1.role === r, `${r} kept when Clerk is off (local QA mode)`);
}
ok(distrustRoles(st('Admin'), true).users.u2.role === 'Admin', 'other users on the device are untouched (display only)');
ok(distrustRoles({ meId: '', users: {} }, true).meId === '', 'signed-out state unchanged');

// 3. After sign-out (cloud mode) only public fields stay on the device
const full = { id: 'u1', name: 'Aida K', nick: 'aida', role: 'Student', level: 'B1', placed: true, email: 'a@example.com', mistakes: [{ q: 1 }],
  test: { answers: [1] }, activity: { '2026-12-01': 3 }, writings: [{ text: 'my essay' }], application: { text: 'x' }, topics: { t: [1] }, friends: ['u2'], clerkId: 'user_1' };
const pub = pickPublic(full) as Record<string, unknown>;
for (const k of ['email', 'mistakes', 'test', 'activity', 'writings', 'application', 'topics']) ok(!(k in pub), `private field "${k}" is removed at sign-out`);
for (const k of ['id', 'name', 'role', 'level', 'clerkId']) ok(k in pub, `public field "${k}" is kept`);

console.log(`access: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
