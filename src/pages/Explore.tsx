import { useState } from 'react';
import { Destination, IconButton, NuzulStayCard, SearchField, SectionHeader, TabBar } from '../components';
import { DeviceFrame } from './DeviceFrame';

// 02 Explore, built from docs/patterns.md.
const destinations = [
  { label: 'Liwa', imageSrc: '/photos/06fa1de4.jpg' },
  { label: 'Al Ain', imageSrc: '/photos/8fc9c3f9.jpg' },
  { label: 'Dibba', imageSrc: '/photos/614b9eea.jpg' },
  { label: 'Hatta', imageSrc: '/photos/425bb6bd.jpg' },
];

const stays = [
  { name: 'Bayt Al Bahr', place: 'Sea-view villa in Dibba', price: 'AED 1,850', rating: '4.92', showBadge: true, imageSrc: '/photos/e0584b41.jpg', imageAlt: 'Villa with a pool above the sea at sunset' },
  { name: 'Liwa dune camp', place: 'Desert camp in Liwa', price: 'AED 1,150', rating: '4.88', showBadge: false, imageSrc: '/photos/06fa1de4.jpg', imageAlt: 'Tents among the dunes at sunset' },
];

export function Explore() {
  const [saved, setSaved] = useState<boolean[]>(stays.map(() => false));
  const [tab, setTab] = useState(0);
  return (
    <DeviceFrame current="#explore">
      <main className="screen__scroll explore__content">
        <header className="explore__header">
          <div className="explore__greeting">
            <p className="explore__hello">Good evening, Layla</p>
            <h1 className="explore__title">Where to next?</h1>
          </div>
          <IconButton icon="bell-01" label="Notifications" />
        </header>

        <SearchField className="explore__search" onSearch={() => (window.location.hash = '#search')} />

        <nav className="explore__destinations" aria-label="Destinations">
          {destinations.map((d) => <Destination key={d.label} {...d} />)}
        </nav>

        <SectionHeader className="explore__section-header" title="Stays for you" actionLabel="See all" />

        <section className="explore__stays" aria-label="Stays for you">
          {stays.map((s, i) => (
            <NuzulStayCard
              key={s.name}
              {...s}
              selected={saved[i]}
              onSelectedChange={(v) => setSaved(saved.map((x, j) => (j === i ? v : x)))}
            />
          ))}
        </section>
      </main>

      <TabBar className="explore__tab-bar" selectedIndex={tab} onSelect={setTab} />
    </DeviceFrame>
  );
}
