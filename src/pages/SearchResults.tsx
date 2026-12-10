import { useState } from 'react';
import { Button, FilterChip, SearchBar, StayRow } from '../components';
import { DeviceFrame } from './DeviceFrame';

// 03 Search results (Figma 121:5641), built from docs/patterns.md.
const dropdowns = ['Top rated', 'Price'];
const toggles = ['Pool', 'Sea view', 'Villa'];

const results = [
  { name: 'Bayt Al Bahr', description: 'Villa, 3 bedrooms', rating: '4.92', reviews: '86', price: 'AED 1,850', total: 'AED 6,090 total', imageSrc: '/photos/e0584b41.jpg' },
  { name: 'Cove house', description: 'Beach house, 2 bedrooms', rating: '4.85', reviews: '41', price: 'AED 1,240', total: 'AED 4,150 total', imageSrc: '/photos/614b9eea.jpg' },
  { name: 'Wadi view cabin', description: 'Cabin, 1 bedroom', rating: '4.90', reviews: '63', price: 'AED 980', total: 'AED 3,320 total', imageSrc: '/photos/425bb6bd.jpg' },
  { name: 'Palm courtyard house', description: 'Heritage house, 4 bedrooms', rating: '4.81', reviews: '120', price: 'AED 1,420', total: 'AED 4,710 total', imageSrc: '/photos/8fc9c3f9.jpg' },
  { name: 'Sand and sea beach house', description: 'Beach house, 3 bedrooms', rating: '4.78', reviews: '34', price: 'AED 1,560', total: 'AED 5,180 total', imageSrc: '/photos/22faea0b.jpg' },
];

export function SearchResults() {
  const [on, setOn] = useState<string[]>(['Pool']);
  const toggle = (f: string) => setOn(on.includes(f) ? on.filter((x) => x !== f) : [...on, f]);
  return (
    <DeviceFrame current="#search">
      <main className="screen__scroll results__content">
        <SearchBar onBack={() => (window.location.hash = '#explore')} />

        <div className="results__filters" role="group" aria-label="Filters">
          {dropdowns.map((f) => <FilterChip key={f} label={f} showDropdown />)}
          {toggles.map((f) => <FilterChip key={f} label={f} selected={on.includes(f)} onClick={() => toggle(f)} />)}
        </div>

        <div className="results__count">
          <h1>38 stays with a pool</h1>
          <p>Prices for 3 nights</p>
        </div>

        <section className="results__list" aria-label="Results">
          {results.map((r) => <StayRow key={r.name} {...r} />)}
        </section>
      </main>

      <div className="results__map">
        <Button size="lg" hierarchy="Primary" onClick={() => (window.location.hash = '#map')}>Show map</Button>
      </div>
    </DeviceFrame>
  );
}
