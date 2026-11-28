import { useState } from 'react';
import { IconButton, NuzulStayCard, TabBar } from '../components';
import { ThemeSwitch } from './ThemeSwitch';

// Built from docs/patterns.md. Parts with no React component get a note, never a drawing.
function Missing({ part, last = false }: { part: string; last?: boolean }) {
  return (
    <div className={last ? 'missing missing--before-stays' : 'missing'} role="note">
      Missing component: <strong>{part}</strong>. Not drawn on purpose.
    </div>
  );
}

const stays = [
  { name: 'Bayt Al Bahr', place: 'Sea-view villa in Dibba', price: 'AED 1,850', showBadge: true },
  { name: 'Bayt Al Bahr', place: 'Sea-view villa in Dibba', price: 'AED 1,850', showBadge: true },
];

export function Explore() {
  const [saved, setSaved] = useState<boolean[]>(stays.map(() => false));
  const [tab, setTab] = useState(0);
  return (
    <div className="explore">
      <div className="explore__tools">
        <a href="#">Components</a>
        <ThemeSwitch />
      </div>

      <div className="explore__screen">
        <main className="explore__content">
          <header className="explore__header">
            <div className="explore__greeting">
              <p className="explore__hello">Good evening, Layla</p>
              <h1 className="explore__title">Where to next?</h1>
            </div>
            <IconButton icon="bell-01" label="Notifications" />
          </header>

          <Missing part="Search field" />
          <Missing part="Destination (four in a row)" />
          <Missing part="Section Header (Stays for you, See all)" last />

          <section className="explore__stays" aria-label="Stays for you">
            {stays.map((s, i) => (
              <NuzulStayCard
                key={i}
                {...s}
                selected={saved[i]}
                onSelectedChange={(v) => setSaved(saved.map((x, j) => (j === i ? v : x)))}
              />
            ))}
          </section>
        </main>

        <TabBar className="explore__tab-bar" selectedIndex={tab} onSelect={setTab} />
      </div>
    </div>
  );
}
