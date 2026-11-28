import type { HTMLAttributes } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import './TabBar.css';

export type TabItem = { label: string; icon: IconName };

export type TabBarProps = {
  /** The four tabs. Figma's Tab Bar always has four. */
  items?: TabItem[];
  /** Which tab is Selected: Tab Item Selected=True in Figma. */
  selectedIndex?: number;
  /** Not in Figma yet: what happens when a tab is chosen. */
  onSelect?: (index: number) => void;
} & Omit<HTMLAttributes<HTMLElement>, 'onSelect'>;

const defaultItems: TabItem[] = [
  { label: 'Explore', icon: 'compass-01' },
  { label: 'Saved', icon: 'heart' },
  { label: 'Trips', icon: 'luggage-01' },
  { label: 'Profile', icon: 'user-01' },
];

export function TabBar({ items = defaultItems, selectedIndex = 0, onSelect, className, ...rest }: TabBarProps) {
  return (
    <nav className={['tab-bar', className].filter(Boolean).join(' ')} aria-label="Main" {...rest}>
      <div className="tab-bar__glass">
        {items.map((item, i) => {
          const selected = i === selectedIndex;
          return (
            <button
              key={item.label}
              type="button"
              className={['tab-item', selected && 'tab-item--selected'].filter(Boolean).join(' ')}
              aria-current={selected ? 'page' : undefined}
              onClick={() => onSelect?.(i)}
            >
              <Icon name={item.icon} className="tab-item__icon" />
              <span className="tab-item__label">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
