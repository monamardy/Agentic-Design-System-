import type { ReactNode } from 'react';
import { ThemeSwitch } from './ThemeSwitch';

// Page tool, not part of the product: frames a screen at iPhone size with links between the screens.
const screens = [
  { hash: '#welcome', label: 'Welcome' },
  { hash: '#explore', label: 'Explore' },
  { hash: '#search', label: 'Search results' },
  { hash: '#map', label: 'Map' },
];

export function DeviceFrame({ current, children }: { current: string; children: ReactNode }) {
  return (
    <div className="device">
      <nav className="device__tools" aria-label="Pages">
        <a href="#">Components</a>
        {screens.map((s) => (
          <a key={s.hash} href={s.hash} aria-current={s.hash === current ? 'page' : undefined}>{s.label}</a>
        ))}
        <ThemeSwitch />
      </nav>
      <div className="device__screen">{children}</div>
    </div>
  );
}
