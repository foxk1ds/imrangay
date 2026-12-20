import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from '@clerk/react';
import './styles.css';
import './theme.css';
import App from './app';
import { ErrorScreen } from './ErrorScreen';
import { CLERK_KEY, CLERK_ON, CLERK_APPEARANCE, CLERK_TEXT } from './clerk';
import { startLang } from './i18n';

startLang();
const container = document.getElementById('root');
if (container) {
  createRoot(container).render(<ErrorScreen>{CLERK_ON ? <ClerkProvider publishableKey={CLERK_KEY} appearance={CLERK_APPEARANCE} localization={CLERK_TEXT}
    // every step (sign-in, sign-up, "continue" after Google/Apple) stays on this site — never Clerk's hosted pages
    signInUrl="/" signUpUrl="/" signInFallbackRedirectUrl="/" signUpFallbackRedirectUrl="/" afterSignOutUrl="/"><App /></ClerkProvider> : <App />}</ErrorScreen>);
}
