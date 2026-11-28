import { useEffect, useState } from 'react';
import './App.css';

type Theme = 'light' | 'dark';

export default function App() {
  const [theme, setTheme] = useState<Theme>('light');

  // tokens.dark.css applies when <html data-theme="dark">.
  useEffect(() => {
    if (theme === 'dark') document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
  }, [theme]);

  return (
    <main className="page">
      <button
        type="button"
        className="theme-switch"
        aria-pressed={theme === 'dark'}
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      >
        {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
      </button>

      <button type="button" className="button">
        Book now
      </button>
    </main>
  );
}
