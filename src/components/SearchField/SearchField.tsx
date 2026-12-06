import type { HTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import './SearchField.css';

export type SearchFieldProps = {
  showFilters?: boolean;
  disabled?: boolean;
  /** Where: the first line, for example "Anywhere". */
  query?: string;
  /** When and who: the second line, for example "Any week, 2 guests". */
  details?: string;
  /** Not in Figma yet: opens the search. */
  onSearch?: () => void;
  /** Not in Figma yet: opens the filters. */
  onFilters?: () => void;
} & HTMLAttributes<HTMLDivElement>;

// Explore's search entry: where and when, with a brand Filters Icon Button.
export function SearchField({
  showFilters = true,
  disabled = false,
  query = 'Anywhere',
  details = 'Any week, 2 guests',
  onSearch,
  onFilters,
  className,
  ...rest
}: SearchFieldProps) {
  return (
    <div role="search" className={['search-field', disabled && 'search-field--disabled', className].filter(Boolean).join(' ')} {...rest}>
      <button type="button" className="search-field__query" onClick={onSearch} disabled={disabled}>
        <Icon name="search-md" className="search-field__icon" />
        <span className="search-field__text">
          <span className="search-field__where">{query}</span>
          <span className="search-field__when">{details}</span>
        </span>
      </button>
      {showFilters && <IconButton icon="sliders-01" label="Filters" className="search-field__filters" onClick={onFilters} disabled={disabled} />}
    </div>
  );
}
