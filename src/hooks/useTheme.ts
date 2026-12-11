import { useEffect, useState } from 'react';
import type { Theme } from '../types';

function getInitialTheme(): Theme {
  try {
    return localStorage.getItem('fv-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#080f1f' : '#f3f7ff');
    try { localStorage.setItem('fv-theme', theme); } catch { /* Tema continua funcional sem storage. */ }
  }, [theme]);

  return {
    theme,
    setTheme,
    toggleTheme: () => setTheme((current) => current === 'dark' ? 'light' : 'dark'),
  };
}
