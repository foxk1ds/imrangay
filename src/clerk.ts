// Clerk publishable key. It is public by design (it ships in the browser bundle);
// the secret key is never used by this front-end-only app.
// VITE_CLERK_PUBLISHABLE_KEY overrides the default; set it to "off" to disable Clerk.
const DEFAULT_KEY = 'pk_test_d2FybS1yYXktNzUzOC5jbGVyay5hY2NvdW50cy5kZXYk';
const ENV_KEY: string = String(((import.meta as any).env && (import.meta as any).env.VITE_CLERK_PUBLISHABLE_KEY) || '');
export const CLERK_KEY: string = ENV_KEY || DEFAULT_KEY;
export const CLERK_ON = /^pk_(test|live)_/.test(CLERK_KEY);

// Clerk's form styled like the LEVEL UP sign-in page (navy panel, cream text, coral actions).
const NAVY = '#1A2240', PANEL = '#212C50', INPUT = '#151C36', LINE = 'rgba(245, 240, 230, .16)', CREAM = '#F5F0E6', MUTED = '#A7B0C2', CORAL = '#E07A5F';
export const CLERK_APPEARANCE = {
  variables: {
    colorPrimary: CORAL, colorPrimaryForeground: NAVY, colorDanger: '#F08A80', colorSuccess: '#7BC79A',
    colorBackground: PANEL, colorForeground: CREAM, colorMutedForeground: MUTED, colorNeutral: CREAM,
    colorInput: INPUT, colorInputForeground: CREAM, colorBorder: LINE, colorShadow: 'transparent',
    colorText: CREAM, colorTextSecondary: MUTED, colorInputBackground: INPUT, colorInputText: CREAM, colorTextOnPrimaryBackground: NAVY,
    borderRadius: '12px', fontFamily: 'Inter, system-ui, sans-serif', fontSize: '15px'
  },
  elements: {
    rootBox: { width: '100%' },
    cardBox: { width: '100%', maxWidth: '420px', boxShadow: 'none', border: `1px solid ${LINE}`, borderRadius: '18px', background: PANEL },
    card: { boxShadow: 'none', padding: '30px 26px', background: PANEL },
    headerTitle: { fontSize: '1.45rem', fontWeight: 700, color: CREAM },
    headerSubtitle: { color: MUTED },
    socialButtonsBlockButton: { minHeight: '48px', border: `1px solid ${LINE}`, backgroundColor: 'rgba(245, 240, 230, .06)', color: CREAM, fontWeight: 600 },
    socialButtonsBlockButtonText: { color: CREAM, fontWeight: 600 },
    dividerLine: { background: LINE }, dividerText: { color: MUTED },
    formFieldLabel: { color: CREAM }, formFieldInput: { background: INPUT, color: CREAM, borderColor: LINE, minHeight: '46px' },
    formButtonPrimary: { minHeight: '48px', fontWeight: 700, background: CORAL, color: NAVY, boxShadow: 'none' },
    footer: { background: 'transparent' }, footerActionText: { color: MUTED }, footerActionLink: { color: CORAL }
  }
} as const;

// Form headings in LEVEL UP's own words (Clerk otherwise shows the dashboard app name in lower case).
export const CLERK_TEXT = {
  signIn: { start: { title: 'Sign in to LEVEL UP', subtitle: 'Use Apple, Google, your email or your username' } },
  signUp: { start: { title: 'Create your LEVEL UP account', subtitle: 'Use Apple, Google or your email' } }
};
