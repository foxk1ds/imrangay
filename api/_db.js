// Public address and key of the school database, shared by the server functions (same defaults as src/cloud.ts).
const LIVE_URL = 'https://psoqccybdsclqxgfexle.supabase.co';
/** A Preview deployment never talks to the live database: '' unless a separate test project is set in VITE_SUPABASE_URL. */
export function databaseUrl(env = process.env) {
  const url = (env.VITE_SUPABASE_URL || LIVE_URL).replace(/\/$/, '');
  return url === 'off' || (env.VERCEL_ENV === 'preview' && url === LIVE_URL) ? '' : url;
}
