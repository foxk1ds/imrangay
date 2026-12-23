// Security headers in vercel.json: the Content-Security-Policy (enforced: the browser blocks everything that is not listed) must match the page.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { SUPABASE_URL } from '../src/cloud';
import { CLERK_KEY } from '../src/clerk';
let pass = 0, fail = 0;
const ok = (c: boolean, m: string) => { if (c) pass++; else { fail++; console.log('  ✗ ' + m); } };
const headers: { key: string; value: string }[] = JSON.parse(readFileSync('vercel.json', 'utf8')).headers.find((h: any) => h.source === '/(.*)').headers;
const get = (k: string) => (headers.find(h => h.key === k) || { value: '' }).value;
const csp = get('Content-Security-Policy');
const part = (n: string) => (csp.split('; ').find(x => x.startsWith(n + ' ')) || '');
const inline = [...readFileSync('index.html', 'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
for (const code of inline) ok(part('script-src').includes(`'sha256-${createHash('sha256').update(code).digest('base64')}'`), 'inline script in index.html changed: update its hash in vercel.json');
ok(!/unsafe-inline|unsafe-eval| (\*|https?:|data:|blob:)( |$)/.test(part('script-src') + ' '), 'script-src allows no unsafe code');
const clerk = 'https://' + Buffer.from(CLERK_KEY.split('_')[2], 'base64').toString().replace(/\$$/, '');
ok(part('script-src').includes(clerk) && part('connect-src').includes(clerk), 'sign-in service allowed');
ok(part('connect-src').includes(SUPABASE_URL) && part('media-src').includes(SUPABASE_URL), 'database and recordings allowed');
ok(part('object-src').includes("'none'") && part('base-uri').includes("'self'") && part('frame-ancestors').includes("'none'"), 'plugins, base address and framing closed');
ok(!get('Content-Security-Policy-Report-Only') && /max-age=\d{8}/.test(get('Strict-Transport-Security')), 'the policy is enforced and HTTPS is remembered');
ok(get('X-Frame-Options') === 'DENY' && get('X-Content-Type-Options') === 'nosniff', 'older headers kept');
// Google: one main address everywhere, and nothing that hides the site from the search.
const page = readFileSync('index.html', 'utf8'), robots = readFileSync('public/robots.txt', 'utf8'), map = readFileSync('public/sitemap.xml', 'utf8');
const home = (page.match(/<link rel="canonical" href="([^"]+)">/) || [])[1] || '';
ok(/^https:\/\/[^/]+\/$/.test(home) && page.includes(`<meta property="og:url" content="${home}">`) && map.includes(`<loc>${home}</loc>`) && robots.includes(`Sitemap: ${home}sitemap.xml`), 'the main address is the same in the page, the sitemap and robots.txt');
ok(!/noindex/i.test(page) && !/^Disallow: \/\s*$/m.test(robots) && /^Disallow: \/api\/$/m.test(robots), 'search engines may read the page, but not the API');
console.log(`headers: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
