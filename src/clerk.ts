// Clerk publishable key. It is public by design (it ships in the browser bundle);
// the secret key is never used by this front-end-only app.
// VITE_CLERK_PUBLISHABLE_KEY overrides the default; set it to "off" to disable Clerk.
const DEFAULT_KEY = 'pk_test_d2FybS1yYXktNzUzOC5jbGVyay5hY2NvdW50cy5kZXYk';
const ENV_KEY: string = String(((import.meta as any).env && (import.meta as any).env.VITE_CLERK_PUBLISHABLE_KEY) || '');
export const CLERK_KEY: string = ENV_KEY || DEFAULT_KEY;
export const CLERK_ON = /^pk_(test|live)_/.test(CLERK_KEY);
