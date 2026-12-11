import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { LanguageProvider } from './i18n';
import './styles/base.css';
import './styles/sections.css';
import './styles/projects.css';
import './styles/interactive.css';
import './styles/responsive.css';
import './styles/resume-overrides.css';
import './styles/black-hole.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
