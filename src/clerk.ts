// Clerk publishable key. It is public by design (it ships in the browser bundle);
// the secret key is never used by this front-end-only app.
// VITE_CLERK_PUBLISHABLE_KEY overrides the default; set it to "off" to disable Clerk.
const DEFAULT_KEY = 'pk_test_d2FybS1yYXktNzUzOC5jbGVyay5hY2NvdW50cy5kZXYk';
const ENV_KEY: string = String(((import.meta as any).env && (import.meta as any).env.VITE_CLERK_PUBLISHABLE_KEY) || '');
export const CLERK_KEY: string = ENV_KEY || DEFAULT_KEY;
export const CLERK_ON = /^pk_(test|live)_/.test(CLERK_KEY);

// Clerk form in the 'Sky & Gold' palette: teal panel (the sidebar colour), white text, gold actions. All text pairs pass WCAG AA.
const NAVY = '#1F1A05', PANEL = '#0B4F66', INPUT = '#083E51', LINE = 'rgba(255, 255, 255, .18)', CREAM = '#FFFFFF', MUTED = '#C9DFE8', CORAL = '#F5B301';
export const CLERK_APPEARANCE = {
  variables: {
    colorPrimary: CORAL, colorPrimaryForeground: NAVY, colorDanger: '#FFC2B8', colorSuccess: '#A6EBC0',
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
    socialButtonsBlockButton: { minHeight: '48px', border: `1px solid ${LINE}`, backgroundColor: 'rgba(255, 255, 255, .08)', color: CREAM, fontWeight: 600 },
    socialButtonsBlockButtonText: { color: CREAM, fontWeight: 600 },
    dividerLine: { background: LINE }, dividerText: { color: MUTED },
    formFieldLabel: { color: CREAM }, formFieldInput: { background: INPUT, color: CREAM, borderColor: LINE, minHeight: '46px' },
    formButtonPrimary: { minHeight: '48px', fontWeight: 700, background: CORAL, color: NAVY, boxShadow: 'none' },
    footer: { background: 'transparent' }, footerActionText: { color: MUTED }, footerActionLink: { color: CORAL }
  }
} as const;

// Form headings in LEVEL UP's own words (Clerk otherwise shows the dashboard app name in lower case).
// The code step and the messages are written here too, so that every one of them has a Russian and a Kazakh translation (src/i18n).
const CODE = { title: 'Check your email', subtitle: 'We sent you a 6-digit code. It may be in Spam.', resendButton: "Didn't receive a code? Resend" };
export const CLERK_TEXT = {
  formFieldInputPlaceholder__emailAddress: 'Enter your email address',
  signIn: {
    start: { title: 'Sign in to LEVEL UP', subtitle: 'Use Apple, Google, your email or your username' },
    emailCode: CODE,
    protectCheck: { title: 'A quick security check', subtitle: 'It usually takes a few seconds.' }
  },
  signUp: {
    start: { title: 'Create your LEVEL UP account', subtitle: 'Use Apple, Google or your email' },
    emailCode: CODE,
    protectCheck: { title: 'A quick security check', subtitle: 'It usually takes a few seconds.' }
  },
  unstable__errors: {
    form_identifier_exists__email_address: 'This email already has a LEVEL UP account. Press “Sign in” below.',
    form_identifier_not_found: 'There is no account with this email or username. Press “Create an account” below.',
    form_code_incorrect: 'The code is not correct. Check it and try again.',
    too_many_requests: 'Too many attempts from this network. Wait a minute and try again.',
    signup_rate_limit_exceeded: 'Too many attempts from this network. Wait a minute and try again.',
    // limits of the sign-in service (its own texts are written for developers)
    user_quota_exceeded: 'New accounts cannot be created right now: the limit of the sign-in service is reached. Tell your teacher.',
    dev_daily_email_recipient_limit_exceeded: 'We cannot send more emails today. Use Google or Apple to continue.'
  }
};
