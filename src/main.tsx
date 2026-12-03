import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from '@clerk/react';
import './styles.css';
import App from './app';
import { CLERK_KEY, CLERK_ON } from './clerk';

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(CLERK_ON ? <ClerkProvider publishableKey={CLERK_KEY} afterSignOutUrl="/"><App /></ClerkProvider> : <App />);
}
