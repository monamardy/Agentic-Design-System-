import {
  Badge, Button, Destination, FilterChip, IconButton, NuzulStayCard, SearchBar, SearchField,
  SectionHeader, SignInButton, StayRow, TabBar, MapPricePin, MapStayCard, iconNames,
} from '../components';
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
          <a href="#welcome">Welcome</a>
          <a href="#explore">Explore</a>
          <a href="#search">Search results</a>
          <a href="#map">Map</a>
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
      <section className="showcase">
        <h2 className="showcase__title">Search Field</h2>
        <div className="showcase__cards">
          <div className="showcase__cell"><SearchField /><span className="showcase__caption">Default</span></div>
        </div>
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Destination</h2>
        <div className="showcase__grid">
          <div className="showcase__cell"><Destination label="Liwa" imageSrc="/photos/06fa1de4.jpg" /><span className="showcase__caption">With photo</span></div>
          <div className="showcase__cell"><Destination label="Hatta" /><span className="showcase__caption">Photo loading</span></div>
        </div>
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Section Header</h2>
        <div className="showcase__cards">
          <div className="showcase__cell"><SectionHeader /><span className="showcase__caption">With See all</span></div>
          <div className="showcase__cell"><SectionHeader title="Recently viewed" showAction={false} /><span className="showcase__caption">showAction false</span></div>
        </div>
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Search Bar</h2>
        <div className="showcase__cards">
          <div className="showcase__cell"><SearchBar /><span className="showcase__caption">Default</span></div>
        </div>
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Filter Chip</h2>
        <div className="showcase__grid">
          <div className="showcase__cell"><FilterChip label="Pool" /><span className="showcase__caption">Selected False</span></div>
          <div className="showcase__cell"><FilterChip label="Pool" selected /><span className="showcase__caption">Selected True</span></div>
          <div className="showcase__cell"><FilterChip label="Price" showDropdown /><span className="showcase__caption">Show Dropdown True</span></div>
          <div className="showcase__cell"><FilterChip label="Price" showDropdown selected /><span className="showcase__caption">Selected · Show Dropdown</span></div>
        </div>
        <div className="showcase__grid">
          {states.map((s) => (
            <div className="showcase__cell" key={`chip-${s.label}`}><FilterChip label="Pool" {...s.props} /><span className="showcase__caption">{s.label}</span></div>
          ))}
          {states.map((s) => (
            <div className="showcase__cell" key={`chip-sel-${s.label}`}><FilterChip label="Pool" selected {...s.props} /><span className="showcase__caption">{s.label} · Selected</span></div>
          ))}
        </div>
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Stay Row</h2>
        <div className="showcase__cards">
          <div className="showcase__cell"><StayRow imageSrc="/photos/e0584b41.jpg" /><span className="showcase__caption">Default</span></div>
        </div>
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Map Price Pin</h2>
        <div className="showcase__cards">
          <div className="showcase__cell"><MapPricePin price="AED 980" /><span className="showcase__caption">Default</span></div>
          <div className="showcase__cell"><MapPricePin price="AED 1,850" selected /><span className="showcase__caption">Selected</span></div>
        </div>
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Map Stay Card</h2>
        <div className="showcase__cards">
          <div className="showcase__cell"><MapStayCard imageSrc="/photos/e0584b41.jpg" /><span className="showcase__caption">Default</span></div>
          <div className="showcase__cell"><MapStayCard imageSrc="/photos/e0584b41.jpg" disabled /><span className="showcase__caption">Disabled</span></div>
        </div>
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Sign In Button</h2>
        <div className="showcase__cards">
          <div className="showcase__cell"><SignInButton provider="Apple" /><span className="showcase__caption">Apple</span></div>
          <div className="showcase__cell"><SignInButton provider="Google" /><span className="showcase__caption">Google</span></div>
          <div className="showcase__cell"><SignInButton provider="Email" /><span className="showcase__caption">Email</span></div>
        </div>
      </section>
    </main>
  );
}
