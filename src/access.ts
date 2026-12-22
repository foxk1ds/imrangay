// LEVEL UP: who may open which staff page, and how roles saved in the browser are treated.
// Pure functions, tested by scripts/check-access.ts. The real security boundary for shared data is the database
// (Row Level Security); these checks keep the interface honest.
export type AccessRole = 'Student' | 'Teacher' | 'Moderator' | 'Director' | 'Admin';

/** Staff pages and the only roles that may open them. Any page not listed is not a staff page. */
export const STAFF_PAGES: Record<string, AccessRole[]> = {
  admin: ['Admin'],
  database: ['Teacher', 'Admin'],
  // the teacher's own workspace: only the classes of the teacher who is signed in
  homework: ['Teacher'],
  reviews: ['Teacher'],
  settings: ['Teacher'],
  moderation: ['Moderator', 'Admin'],
  school: ['Director', 'Admin'],
  materials: ['Teacher', 'Admin'],
};
/** Pages for some roles only, that are not staff pages (each role sees its own version of the page). */
export const ROLE_PAGES: Record<string, AccessRole[]> = {
  classes: ['Student', 'Teacher', 'Admin'],
};

export function canOpen(role: AccessRole, page: string): boolean {
  const allow = STAFF_PAGES[page] || ROLE_PAGES[page];
  return !allow || allow.includes(role);
}

interface RoleState { meId: string; users: Record<string, { role: AccessRole } & Record<string, any>> }
/** With Clerk on, a staff role saved in localStorage is never trusted on load: the signed-in user starts as Student
 *  until Clerk confirms the real role from publicMetadata. */
export function distrustRoles<S extends RoleState>(o: S, clerkOn: boolean): S {
  if (!clerkOn || !o.meId || !o.users[o.meId] || o.users[o.meId].role === 'Student') return o;
  return { ...o, users: { ...o.users, [o.meId]: { ...o.users[o.meId], role: 'Student' } } };
}

/** Fields of another user that may stay on a shared device after that user signs out (cloud mode). */
export const PUBLIC_FIELDS = ['id', 'name', 'nick', 'username', 'role', 'level', 'placed', 'verified', 'registered', 'clerkId', 'friends', 'badges', 'xpWeek', 'avatar'] as const;
export function pickPublic<T extends Record<string, any>>(u: T): Partial<T> {
  const out: Record<string, any> = {};
  for (const k of PUBLIC_FIELDS) if (u[k] !== undefined) out[k] = u[k];
  return out as Partial<T>;
}
