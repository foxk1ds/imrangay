// LEVEL UP · voice answers kept in this browser (IndexedDB) when the shared database is not connected.
// The teacher can listen on the same device; with the database connected, homework recordings go to private
// Supabase Storage instead (src/school.ts).
const DB = 'levelup-audio', STORE = 'clips';
function open(): Promise<IDBDatabase> {
  return new Promise((res, rej) => {
    if (typeof indexedDB === 'undefined') { rej(new Error('IndexedDB is not available')); return; }
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
export async function saveClip(id: string, blob: Blob): Promise<void> {
  const db = await open();
  await new Promise<void>((res, rej) => { const t = db.transaction(STORE, 'readwrite'); t.objectStore(STORE).put(blob, id); t.oncomplete = () => res(); t.onerror = () => rej(t.error); });
  db.close();
}
export async function loadClip(id: string): Promise<Blob | null> {
  const db = await open();
  const b = await new Promise<Blob | null>((res, rej) => { const t = db.transaction(STORE, 'readonly'); const g = t.objectStore(STORE).get(id); g.onsuccess = () => res((g.result as Blob) || null); g.onerror = () => rej(g.error); });
  db.close(); return b;
}
export async function deleteClip(id: string): Promise<void> {
  const db = await open();
  await new Promise<void>((res) => { const t = db.transaction(STORE, 'readwrite'); t.objectStore(STORE).delete(id); t.oncomplete = () => res(); t.onerror = () => res(); });
  db.close();
}
