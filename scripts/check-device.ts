// Shared school computers: what is removed from the browser at sign-out, and when an idle session ends (src/device.ts).
import { wipeStore, idleExpired, KEEP_KEYS, IDLE_MS } from '../src/device';
let pass = 0, fail = 0;
const check = (n: string, ok: boolean, x = '') => { if (ok) pass++; else { fail++; console.log('FAIL', n, x); } };
function mem(init: Record<string, string>) {
  const m = new Map(Object.entries(init));
  return { get length() { return m.size; }, key: (i: number) => [...m.keys()][i] ?? null, removeItem: (k: string) => { m.delete(k); }, m };
}
const st = mem({
  'levelup-v1': '{"users":{"a":{}}}', 'levelup-cloud-user_A': '1', 'levelup-hw-u1-t1': 'draft', 'levelup-placement-draft-u1': 'x',
  'levelup-asked-test-u1': '1', 'levelup-last-active': '1', 'levelup-prefs-v1': '{}', 'levelup-reader-size': '18', 'levelup-signing-out': '1',
  'other-site-key': 'keep'
});
const gone = wipeStore(st, KEEP_KEYS);
check('all personal LEVEL UP keys removed', ['levelup-v1', 'levelup-cloud-user_A', 'levelup-hw-u1-t1', 'levelup-placement-draft-u1', 'levelup-asked-test-u1', 'levelup-last-active'].every(k => !st.m.has(k)), JSON.stringify([...st.m.keys()]));
check('display settings kept', st.m.has('levelup-prefs-v1') && st.m.has('levelup-reader-size'));
check('sign-out marker kept (finishes an interrupted sign-out)', st.m.has('levelup-signing-out'));
check('keys of other sites untouched', st.m.get('other-site-key') === 'keep');
check('returns what it removed', gone.length === 6);
check('no storage → no crash', wipeStore(null, KEEP_KEYS).length === 0);
const now = 1_800_000_000_000;
check('fresh activity is not idle', !idleExpired(now - 60_000, now));
check('31 minutes idle ends the session', idleExpired(now - IDLE_MS - 60_000, now));
check('no record yet is not idle', !idleExpired(null, now));
console.log(`device: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
