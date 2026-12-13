// LEVEL UP · shared school computers.
// With the school database connected, everything a signed-in user needs comes back from the database at the next
// sign-in, so nothing personal has to stay in the browser after sign-out. wipeDevice() removes LEVEL UP's own data from
// this browser: localStorage and sessionStorage keys, the IndexedDB voice clips and any Cache Storage. Only display
// preferences (theme, reader text size) are kept, because they say nothing about a person.

/** localStorage keys kept after sign-out: display settings only. */
export const KEEP_KEYS = ['levelup-prefs-v1', 'levelup-reader-size', 'levelup-signing-out', 'levelup-lang'];
/** sessionStorage keys kept: the account type chosen on the sign-up form a moment ago. */
export const KEEP_SESSION = ['levelup-signup-role'];
/** After this long without any input, a signed-in session is ended (also when the browser was closed and reopened). */
export const IDLE_MS = 30 * 60 * 1000;
export const ACTIVE_KEY = 'levelup-last-active';

type Store = Pick<Storage, 'length' | 'key' | 'removeItem'>;
/** Remove every key that starts with "levelup-" except the ones listed. Returns the removed keys. */
export function wipeStore(st: Store | null | undefined, keep: string[]): string[] {
  if (!st) return [];
  const gone: string[] = [];
  for (let i = st.length - 1; i >= 0; i--) {
    const k = st.key(i);
    if (k && k.startsWith('levelup-') && keep.indexOf(k) < 0) gone.push(k);
  }
  gone.forEach(k => { try { st.removeItem(k); } catch (e) { /* ignore */ } });
  return gone;
}

export async function wipeDevice(): Promise<void> {
  try { wipeStore(window.localStorage, KEEP_KEYS); } catch (e) { /* storage blocked */ }
  try { wipeStore(window.sessionStorage, KEEP_SESSION); } catch (e) { /* storage blocked */ }
  try { if (typeof indexedDB !== 'undefined') indexedDB.deleteDatabase('levelup-audio'); } catch (e) { /* ignore */ }
  try { if (typeof caches !== 'undefined') { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } } catch (e) { /* ignore */ }
}

/** True when the last recorded activity is older than IDLE_MS (a missing record counts as fresh). */
export function idleExpired(last: number | null, now = Date.now()): boolean {
  return !!last && now - last > IDLE_MS;
}
