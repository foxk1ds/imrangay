// A Preview deployment must never reach the live school database, in the browser or in the server functions.
import { databaseUrl as browserUrl, isPreviewHost } from '../src/cloud';
import { databaseUrl as serverUrl } from '../api/_db.js';
let pass = 0, fail = 0; const ok = (n: string, c: boolean) => { if (c) pass++; else { fail++; console.log('FAIL', n); } };
const LIVE = 'https://psoqccybdsclqxgfexle.supabase.co', TEST = 'https://test-project.supabase.co';
const PREVIEW = 'app-git-fix-school-demo-some-team-s-projects.vercel.app', SITE = 'lvlup-catalyst.vercel.app';
ok('Preview address is recognised', isPreviewHost(PREVIEW));
ok('the live site is not a Preview', !isPreviewHost(SITE) && !isPreviewHost('localhost') && !isPreviewHost(''));
ok('browser: Preview without settings has no database', browserUrl('', PREVIEW) === 'off');
ok('browser: Preview refuses the live address', browserUrl(LIVE, PREVIEW) === 'off' && browserUrl(LIVE + '/', PREVIEW) === 'off');
ok('browser: Preview accepts a separate test project', browserUrl(TEST, PREVIEW) === TEST);
ok('browser: the live site is unchanged', browserUrl('', SITE) === '' && browserUrl(LIVE, SITE) === LIVE && browserUrl('off', SITE) === 'off');
ok('server: Preview has no live database', serverUrl({ VERCEL_ENV: 'preview' }) === '' && serverUrl({ VERCEL_ENV: 'preview', VITE_SUPABASE_URL: LIVE + '/' }) === '');
ok('server: Preview accepts a separate test project', serverUrl({ VERCEL_ENV: 'preview', VITE_SUPABASE_URL: TEST }) === TEST);
ok('server: Production is unchanged', serverUrl({ VERCEL_ENV: 'production' }) === LIVE && serverUrl({}) === LIVE);
console.log(`${pass} passed, ${fail} failed`); if (fail) process.exit(1);
