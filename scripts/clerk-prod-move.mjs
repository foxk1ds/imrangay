// LEVEL UP · move accounts from the Clerk DEVELOPMENT instance to the PRODUCTION instance. Run by the adult owner of the
// Clerk and Supabase accounts on their own computer; the keys stay in their terminal and are never saved by this script.
//
//   CLERK_DEV_SECRET_KEY=… CLERK_PROD_SECRET_KEY=… node scripts/clerk-prod-move.mjs plan
//       pairs development and production users by e-mail and prints the plan (ids only). Changes nothing.
//   … node scripts/clerk-prod-move.mjs import --apply
//       creates the missing production users: same e-mail, name and role (public_metadata), external_id = old id.
//       No password is set: people sign in with the e-mail code as before.
//   … SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… node scripts/clerk-prod-move.mjs move --apply
//       for every pair: moves the voice recordings folder <old id>/ to <new id>/ in the "recordings" bucket, then calls
//       move_clerk_account(old, new) (migration 17) so the profile, XP, classes and homework follow the person.
// Without --apply every step only prints what it would do. Do the move BEFORE people sign in to the production site.
const CLERK = 'https://api.clerk.com/v1';

export async function clerkUsers(key, f = fetch) {
  const out = [];
  for (let offset = 0; ; offset += 100) {
    const r = await f(`${CLERK}/users?limit=100&offset=${offset}&order_by=created_at`, { headers: { authorization: `Bearer ${key}` } });
    if (!r.ok) throw new Error(`Clerk users: HTTP ${r.status}`);
    const page = await r.json(); out.push(...page); if (page.length < 100) return out;
  }
}
const email = u => String((u.email_addresses || []).find(e => e.id === u.primary_email_address_id)?.email_address || u.email_addresses?.[0]?.email_address || '').toLowerCase();

/** Pairs users by primary e-mail. Returns ids only, plus the development users still missing in production. */
export function plan(dev, prod) {
  const byMail = new Map(prod.map(u => [email(u), u]));
  const pairs = [], missing = [], noMail = [];
  for (const u of dev) {
    const m = email(u); if (!m) { noMail.push(u.id); continue; }
    const p = byMail.get(m); if (p) pairs.push({ old: u.id, new: p.id }); else missing.push(u);
  }
  return { pairs, missing, noMail };
}
export const importBody = u => ({
  email_address: [email(u)], first_name: u.first_name || undefined, last_name: u.last_name || undefined,
  public_metadata: u.public_metadata || {}, external_id: u.id, skip_password_requirement: true
});

async function listFolder(base, key, prefix, f) {
  const r = await f(`${base}/storage/v1/object/list/recordings`, { method: 'POST', headers: { authorization: `Bearer ${key}`, apikey: key, 'content-type': 'application/json' }, body: JSON.stringify({ prefix, limit: 1000 }) });
  if (!r.ok) throw new Error(`list ${prefix}: HTTP ${r.status}`);
  const items = await r.json(), files = [];
  for (const it of items) { if (it.id) files.push(`${prefix}${it.name}`); else files.push(...await listFolder(base, key, `${prefix}${it.name}/`, f)); }
  return files;
}
/** Moves one person's recordings and database rows. Files first: if a move fails, the database still points at the old id. */
export async function moveOne(pair, { base, key, apply, f = fetch, log = console.log }) {
  const files = await listFolder(base, key, `${pair.old}/`, f), h = { authorization: `Bearer ${key}`, apikey: key, 'content-type': 'application/json' };
  log(`${pair.old} → ${pair.new}: ${files.length} recording(s)`);
  if (!apply) return { files: files.length, db: 'not run (dry run)' };
  for (const src of files) {
    const r = await f(`${base}/storage/v1/object/move`, { method: 'POST', headers: h, body: JSON.stringify({ bucketId: 'recordings', sourceKey: src, destinationKey: pair.new + src.slice(pair.old.length) }) });
    if (!r.ok) throw new Error(`move ${src}: HTTP ${r.status}`);
  }
  const r = await f(`${base}/rest/v1/rpc/move_clerk_account`, { method: 'POST', headers: h, body: JSON.stringify({ p_old: pair.old, p_new: pair.new }) });
  if (!r.ok) throw new Error(`move_clerk_account ${pair.old}: HTTP ${r.status} ${await r.text()}`);
  return { files: files.length, db: await r.json() };
}

async function main() {
  const [step] = process.argv.slice(2), apply = process.argv.includes('--apply'), env = process.env;
  if (!['plan', 'import', 'move'].includes(step)) { console.log('usage: node scripts/clerk-prod-move.mjs plan | import [--apply] | move [--apply]'); process.exit(1); }
  if (!env.CLERK_DEV_SECRET_KEY?.startsWith('sk_test_') || !env.CLERK_PROD_SECRET_KEY?.startsWith('sk_live_')) throw new Error('CLERK_DEV_SECRET_KEY must be sk_test_…, CLERK_PROD_SECRET_KEY must be sk_live_…');
  const p = plan(await clerkUsers(env.CLERK_DEV_SECRET_KEY), await clerkUsers(env.CLERK_PROD_SECRET_KEY));
  console.log(`paired: ${p.pairs.length} · missing in production: ${p.missing.length} · without e-mail: ${p.noMail.length}${apply ? '' : ' · DRY RUN'}`);
  if (step === 'import') for (const u of p.missing) {
    console.log(`create production user for ${u.id}`);
    if (apply) { const r = await fetch(`${CLERK}/users`, { method: 'POST', headers: { authorization: `Bearer ${env.CLERK_PROD_SECRET_KEY}`, 'content-type': 'application/json' }, body: JSON.stringify(importBody(u)) }); if (!r.ok) throw new Error(`create ${u.id}: HTTP ${r.status}`); }
  }
  if (step === 'move') {
    if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are needed');
    for (const pair of p.pairs) console.log(JSON.stringify(await moveOne(pair, { base: env.SUPABASE_URL.replace(/\/$/, ''), key: env.SUPABASE_SERVICE_ROLE_KEY, apply })));
  }
}
if (process.argv[1] && process.argv[1].endsWith('clerk-prod-move.mjs')) main().catch(e => { console.error('stopped:', e.message); process.exit(1); });
