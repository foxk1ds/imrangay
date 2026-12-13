// Looks for secret keys in tracked files, in the built site and (with --history) in every earlier commit.
// Prints the file and the kind of secret, never the value. Public keys (pk_…, sb_publishable_…) are allowed.
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
const KINDS = [['Clerk or Stripe secret key', /\bsk_(test|live)_[A-Za-z0-9]{20,}/g], ['Supabase secret key', /\bsb_secret_[A-Za-z0-9_-]{16,}/g], ['Google API key', /\bAIza[0-9A-Za-z_-]{35}/g],
  ['OpenAI or Anthropic key', /\bsk-(proj-|ant-|svcacct-)?[A-Za-z0-9_-]{24,}/g], ['GitHub token', /\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})/g], ['AWS key', /\bAKIA[0-9A-Z]{16}\b/g],
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/g], ['database URL with password', /postgres(ql)?:\/\/[^\s:'"]+:[^\s@'"]{6,}@/g], ['Telegram bot token', /\b\d{8,10}:AA[A-Za-z0-9_-]{33}\b/g]];
const jwtSecret = t => [...t.matchAll(/\beyJ[A-Za-z0-9_-]{10,}\.(eyJ[A-Za-z0-9_-]{10,})\.[A-Za-z0-9_-]{10,}/g)].some(m => { try { return /service_role/.test(Buffer.from(m[1], 'base64url').toString()); } catch { return false; } });
export function scan(text) { const k = KINDS.filter(([, re]) => { re.lastIndex = 0; return re.test(text); }).map(([n]) => n); if (jwtSecret(text)) k.push('Supabase service_role token'); return k; }
const hits = new Set(), look = (where, text) => scan(text).forEach(k => hits.add(`${where}: ${k}`));
const walk = d => existsSync(d) ? readdirSync(d).flatMap(f => { const p = d + '/' + f; return statSync(p).isDirectory() ? walk(p) : [p]; }) : [];
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 30 });
const TEXT = /\.(mp3|wav|m4a|jpe?g|png|webp|woff2?|ico|pdf)$/i;
const files = git('ls-files', '-z').split('\0').filter(f => f && !TEXT.test(f)), built = walk('dist').filter(f => !TEXT.test(f));
files.forEach(f => look(f, readFileSync(f, 'utf8'))); built.forEach(f => look(f, readFileSync(f, 'utf8')));
git('ls-files').split('\n').filter(f => /(^|\/)\.env(\.|$)/.test(f) && !f.endsWith('.env.example')).forEach(f => hits.add(f + ': environment file is tracked'));
built.filter(f => /(^|\/)\.env|\.map$|\.sql$/.test(f)).forEach(f => hits.add(f + ': must not be published'));
if (process.argv.includes('--history')) git('log', '--all', '-p', '--no-color', '--unified=0').split(/^commit /m).forEach(c => look('commit ' + c.slice(0, 10), c));
// the scanner itself must work: a made-up key is found, public keys are not
if (!scan('x = "sk_' + 'test_' + 'a'.repeat(30) + '"').length || scan('pk_test_' + 'a'.repeat(40) + ' sb_publishable_' + 'a'.repeat(30)).length) { console.error('the scanner does not work'); process.exit(2); }
console.log(`secrets: ${files.length} tracked and ${built.length} built files${process.argv.includes('--history') ? ' and the whole history' : ''} checked, ${hits.size} found`); hits.forEach(h => console.log('  ' + h)); if (hits.size) process.exit(1);
