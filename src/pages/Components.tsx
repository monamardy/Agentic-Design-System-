import { Badge, Button, IconButton, NuzulStayCard, TabBar, iconNames } from '../components';
import { ThemeSwitch } from './ThemeSwitch';

const states = [
  { label: 'Default', props: {} },
  { label: 'Hover', props: { 'data-state': 'hover' } },
  { label: 'Pressed', props: { 'data-state': 'pressed' } },
  { label: 'Focus', props: { 'data-state': 'focus' } },
  { label: 'Disabled', props: { disabled: true } },
] as const;

export function Components() {
  return (
    <main className="page">
      <header className="page__header">
        <h1 className="page__title">Components</h1>
        <nav className="page__nav">
          <a href="#explore">Explore</a>
          <ThemeSwitch />
        </nav>
      </header>

      <section className="showcase">
        <h2 className="showcase__title">Button</h2>
        <div className="showcase__grid">
          {states.map((s) => (
            <div className="showcase__cell" key={`p-${s.label}`}>
              <Button size="lg" hierarchy="Primary" {...s.props}>Book now</Button>
              <span className="showcase__caption">lg · Primary · {s.label}</span>
            </div>
          ))}
          {states.map((s) => (
            <div className="showcase__cell" key={`l-${s.label}`}>
              <Button size="md" hierarchy="Link Color" {...s.props}>See all</Button>
              <span className="showcase__caption">md · Link Color · {s.label}</span>
            </div>
          ))}
          <div className="showcase__cell">
            <Button size="lg" hierarchy="Primary" showIconLeading iconLeading="heart">Save stay</Button>
            <span className="showcase__caption">lg · Primary · Show Icon Leading</span>
          </div>
        </div>
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Icon Button</h2>
        <div className="showcase__grid">
          {iconNames.map((name) => (
            <div className="showcase__cell" key={name}>
              <IconButton icon={name} label={name} />
              <span className="showcase__caption">{name}</span>
            </div>
          ))}
          <div className="showcase__cell">
            <IconButton icon="bell-01" label="Notifications" data-state="focus" />
            <span className="showcase__caption">Focus</span>
          </div>
          <div className="showcase__cell">
            <IconButton icon="heart" label="Saved" pressed />
            <span className="showcase__caption">pressed (saved)</span>
          </div>
        </div>
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Badge</h2>
        <div className="showcase__grid">
          <div className="showcase__cell"><Badge /><span className="showcase__caption">Default label</span></div>
          <div className="showcase__cell"><Badge label="New" /><span className="showcase__caption">Label "New"</span></div>
        </div>
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Stay Card</h2>
        <div className="showcase__cards">
          <div className="showcase__cell"><NuzulStayCard /><span className="showcase__caption">Selected False · Show Badge True</span></div>
          <div className="showcase__cell"><NuzulStayCard selected /><span className="showcase__caption">Selected True</span></div>
          <div className="showcase__cell">
            <NuzulStayCard showBadge={false} name="Cove house" place="Beach house in Dibba" price="AED 1,240" />
            <span className="showcase__caption">Show Badge False</span>
          </div>
        </div>
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Tab Bar</h2>
        <div className="showcase__cards">
          <div className="showcase__cell"><TabBar selectedIndex={0} /><span className="showcase__caption">Explore selected</span></div>
          <div className="showcase__cell"><TabBar selectedIndex={2} /><span className="showcase__caption">Trips selected</span></div>
        </div>
      </section>
    </main>
  );
}
