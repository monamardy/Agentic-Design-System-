import { useEffect, useState } from 'react';

// tokens.dark.css applies when <html data-theme="dark">.
export function ThemeSwitch() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  useEffect(() => {
    if (dark) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
  }, [dark]);
  return (
    <button type="button" className="theme-switch" aria-pressed={dark} onClick={() => setDark(!dark)}>
      {dark ? 'Switch to Light' : 'Switch to Dark'}
    </button>
  );
}
