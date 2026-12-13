// A small stand-in for the Supabase data API, for tests on this computer only: the real migrations on PGlite, the same
// roles and Row Level Security, the same URLs. It listens on 127.0.0.1, keeps everything in memory, contains invented
// people only and does NOT check token signatures, so it must never be put on a network.
// Run: npm run db:local   (options: PORT=4400, UPTO=7 for the database without migrations 8 and 9)
import { createServer } from 'node:http';
import { readFileSync, readdirSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { allKeys, keysSql } from '../export-keys';

export const SETUP = `
  create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
  grant usage on schema public to anon, authenticated, service_role;
  create schema auth; create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
  grant usage on schema auth to anon, authenticated; grant execute on function auth.jwt() to anon, authenticated;
  create schema storage; create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text references storage.buckets(id), name text not null, owner text);
  create function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;
  alter table storage.objects enable row level security; grant usage on schema storage to anon, authenticated;
  grant select, insert, update, delete on storage.objects to authenticated; grant select on storage.buckets to anon, authenticated;
  alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;`;
const root = new URL('../', import.meta.url);
/** openDefaults = the platform gives every new table and function to the browser roles (some Supabase projects and servers do). */
export async function freshDb(upTo = 99, openDefaults = true): Promise<PGlite> {
  const db = new PGlite(); await db.exec(openDefaults ? SETUP : SETUP.replace(/alter default privileges[^;]*;/g, ''));
  const files = readdirSync(new URL('migrations', root)).sort();
  for (const f of files.slice(0, upTo)) {
    if (f.includes('000009')) await db.exec(readFileSync(new URL('seed.sql', root), 'utf8'));
    await db.exec(readFileSync(new URL('migrations/' + f, root), 'utf8'));
  }
  if (upTo >= 8) await db.exec(keysSql(await allKeys()));
  return db;
}
const id = (s: string) => { if (!/^[a-z_][a-z0-9_]*$/.test(s)) throw { code: 'PGRST100', message: 'bad name ' + s }; return `"${s}"`; };
const OPS: Record<string, string> = { eq: '=', neq: '<>', gte: '>=', lte: '<=', gt: '>', lt: '<' };
type Res = { status: number; body: unknown };
/** One request, executed as PostgREST would: one transaction, the caller's claims, role anon or authenticated. */
export async function handle(db: PGlite, method: string, url: URL, body: any, claims: any, prefer = '', single = false): Promise<Res> {
  const path = url.pathname.replace(/^\/rest\/v1\//, ''), p: unknown[] = [];
  return await db.transaction(async (tx): Promise<Res> => {
    await tx.query(`select set_config('request.jwt.claims', $1, true)`, [claims ? JSON.stringify({ role: 'authenticated', ...claims }) : '']);
    const role = `set local role ${claims ? 'authenticated' : 'anon'}`;
    if (path.startsWith('rpc/')) {
      const fn = path.slice(4); id(fn);
      const f = (await tx.query<any>(`select p.proretset set, p.prorettype::regtype::text ret, coalesce(p.proargnames, '{}') names,
        (select array_agg(t::regtype::text) from unnest(coalesce(p.proallargtypes, p.proargtypes::oid[])) t) types
        from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname = $1`, [fn])).rows[0];
      if (!f) return { status: 404, body: { code: 'PGRST202', message: 'Could not find the function ' + fn } };
      await tx.exec(role);
      const args = Object.entries(body || {}).map(([k, v]) => {
        const t = f.types[f.names.indexOf(k)]; if (!t) throw { code: 'PGRST202', message: 'unknown argument ' + k };
        p.push(t === 'jsonb' ? JSON.stringify(v) : v); return `${id(k)} => $${p.length}::${t}`;
      });
      const r = await tx.query<any>(`select * from public.${id(fn)}(${args.join(', ')})`, p);
      return f.ret === 'void' ? { status: 204, body: null } : { status: 200, body: f.set ? r.rows : Object.values(r.rows[0])[0] };
    }
    await tx.exec(role);
    const t = 'public.' + id(path), where: string[] = [], q = url.searchParams;
    for (const [k, v] of q) {
      if (['select', 'order', 'limit', 'offset', 'on_conflict', 'columns'].includes(k)) continue;
      const m = /^(eq|neq|in|is|gte|lte|gt|lt)\.(.*)$/s.exec(v); if (!m) throw { code: 'PGRST100', message: 'filter not supported: ' + v };
      if (m[1] === 'in') { p.push(m[2].slice(1, -1).split(',').filter(Boolean).map(x => x.replace(/^"|"$/g, ''))); where.push(`${id(k)}::text = any($${p.length}::text[])`); }
      else if (m[1] === 'is') where.push(`${id(k)} is ${m[2] === 'null' ? 'null' : m[2] === 'true' ? 'true' : 'false'}`);
      else { p.push(m[2]); where.push(`${id(k)}::text ${OPS[m[1]]} $${p.length}`); }
    }
    const w = where.length ? ' where ' + where.join(' and ') : '';
    const cols = (q.get('select') || '*').split(',').map(c => c.trim() === '*' ? '*' : id(c.trim())).join(', ');
    const back = /return=representation/.test(prefer) ? ' returning ' + cols : '';
    let rows: any[];
    if (method === 'GET' || method === 'HEAD') {
      const o = (q.get('order') || '').split(',').filter(Boolean).map(x => { const [c, ...d] = x.split('.'); return `${id(c)}${d.includes('desc') ? ' desc' : ''}${d.includes('nullslast') ? ' nulls last' : ''}`; }).join(', ');
      rows = (await tx.query<any>(`select ${cols} from ${t}${w}${o ? ' order by ' + o : ''} limit ${Math.min(1000, Number(q.get('limit') || 1000))} offset ${Number(q.get('offset') || 0)}`, p)).rows;
    } else if (method === 'POST') {
      const list = Array.isArray(body) ? body : [body], c = [...new Set(list.flatMap((x: any) => Object.keys(x)))] as string[], cs = c.map(id).join(', '), conf = q.get('on_conflict');
      const target = conf ? ` on conflict (${conf.split(',').map(id).join(', ')}) do ` : '';
      const up = !conf ? '' : /merge-duplicates/.test(prefer) ? `${target}update set ${c.map(x => `${id(x)} = excluded.${id(x)}`).join(', ')}` : `${target}nothing`;
      rows = (await tx.query<any>(`insert into ${t} (${cs}) select ${cs} from jsonb_populate_recordset(null::${t}, $1::jsonb)${up}${back}`, [JSON.stringify(list)])).rows;
    } else if (method === 'PATCH') {
      const n = p.push(JSON.stringify(body));
      rows = (await tx.query<any>(`update ${t} set ${Object.keys(body).map(x => `${id(x)} = (select r.${id(x)} from jsonb_populate_record(null::${t}, $${n}::jsonb) r)`).join(', ')}${w}${back}`, p)).rows;
    } else if (method === 'DELETE') rows = (await tx.query<any>(`delete from ${t}${w}${back}`, p)).rows;
    else return { status: 405, body: null };
    if (single) return rows.length === 1 ? { status: 200, body: rows[0] } : { status: 406, body: { code: 'PGRST116', details: `The result contains ${rows.length} rows`, message: 'JSON object requested, multiple (or no) rows returned' } };
    return { status: method === 'POST' ? 201 : back || method === 'GET' ? 200 : 204, body: back || method === 'GET' ? rows : null };
  }).catch((e: any): Res => ({ status: e.code === '42501' ? (claims ? 403 : 401) : e.code === 'PGRST202' ? 404 : 400, body: { code: e.code || 'XX000', message: String(e.message || e) } }));
}
export const readClaims = (auth: string | undefined, role?: string) => {
  try { const c = JSON.parse(Buffer.from(String(auth).split('.')[1], 'base64url').toString()); return c.sub ? { sub: c.sub, levelup_role: role || c.levelup_role } : null; } catch { return null; }
};

if (process.argv[1] && process.argv[1].endsWith('local-api.mts')) {
  const db = await freshDb(Number(process.env.UPTO || 99)), port = Number(process.env.PORT || 4400), log: string[] = [];
  createServer((req, res) => {
    const parts: Buffer[] = []; req.on('data', d => parts.push(d));
    req.on('end', async () => {
      const url = new URL(req.url || '/', 'http://x'), raw = Buffer.concat(parts).toString();
      if (url.pathname === '/log') { res.end(JSON.stringify(log.splice(0))); return; }
      if (url.pathname === '/sql') { const r = await db.query(raw).then(x => x.rows, e => ({ error: e.message })); res.end(JSON.stringify(r)); return; }
      const r = await handle(db, req.method || 'GET', url, raw ? JSON.parse(raw) : null, readClaims(req.headers.authorization, req.headers['x-test-role'] as string), String(req.headers.prefer || ''), /vnd\.pgrst\.object/.test(String(req.headers.accept)));
      if (r.status >= 400) log.push(`${req.method} ${url.pathname} ${r.status} ${JSON.stringify(r.body)}`);
      res.writeHead(r.status, { 'content-type': 'application/json' }); res.end(r.status === 204 ? undefined : JSON.stringify(r.body));
    });
  }).listen(port, '127.0.0.1', () => console.log('local test database on http://127.0.0.1:' + port));
}
