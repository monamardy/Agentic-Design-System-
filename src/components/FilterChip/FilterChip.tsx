import type { ButtonHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import './FilterChip.css';

export type FilterChipProps = {
  selected?: boolean;
  showDropdown?: boolean;
  label?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed'>;

// Filter Chip: a pill that filters a list. Selected is a variant; the dropdown arrow is a Boolean.
export function FilterChip({
  selected = false,
  showDropdown = false,
  label = 'Price',
  className,
  type = 'button',
  ...rest
}: FilterChipProps) {
  return (
    <button
      type={type}
      className={['filter-chip', selected && 'filter-chip--selected', className].filter(Boolean).join(' ')}
      aria-pressed={showDropdown ? undefined : selected}
      aria-haspopup={showDropdown ? 'listbox' : undefined}
      {...rest}
    >
      <span>{label}</span>
      {showDropdown && <Icon name="chevron-down" className="filter-chip__icon" />}
    </button>
  );
}
