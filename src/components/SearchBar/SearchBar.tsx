import type { HTMLAttributes } from 'react';
import { IconButton } from '../IconButton/IconButton';
import './SearchBar.css';

export type SearchBarProps = {
  disabled?: boolean;
  showBack?: boolean;
  showFilters?: boolean;
  /** Where, for example "Dibba, Fujairah". */
  query?: string;
  /** When and who, for example "12 to 15 Dec, 4 guests". */
  details?: string;
  /** Not in Figma yet: what Back, the summary and Filters do. */
  onBack?: () => void;
  onEdit?: () => void;
  onFilters?: () => void;
} & HTMLAttributes<HTMLDivElement>;

// Search Bar: the top of Search results. Back, a summary of the search, and Filters.
export function SearchBar({
  disabled = false,
  showBack = true,
  showFilters = true,
  query = 'Dibba, Fujairah',
  details = '12 to 15 Dec, 4 guests',
  onBack,
  onEdit,
  onFilters,
  className,
  ...rest
}: SearchBarProps) {
  return (
    <div role="search" className={['search-bar', className].filter(Boolean).join(' ')} {...rest}>
      {showBack && <IconButton icon="chevron-left" label="Back" onClick={onBack} />}
      <button type="button" className="search-bar__summary" onClick={onEdit} disabled={disabled} aria-label={`Edit search: ${query}, ${details}`}>
        <span className="search-bar__where">{query}</span>
        <span className="search-bar__when">{details}</span>
      </button>
      {showFilters && <IconButton icon="sliders-01" label="Filters" onClick={onFilters} />}
    </div>
  );
}
