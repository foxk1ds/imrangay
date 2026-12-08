import '@fontsource/fraunces/latin-500.css';
import '@fontsource/fraunces/latin-600.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import App from './app';

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(<App />);
}
