import type { HTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import './SearchBar.css';

export type SearchBarProps = {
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
      <button type="button" className="search-bar__back" aria-label="Back" onClick={onBack}>
        <Icon name="chevron-left" className="search-bar__back-icon" />
      </button>
      <div className="search-bar__group">
        <button type="button" className="search-bar__summary" onClick={onEdit} aria-label={`Edit search: ${query}, ${details}`}>
          <span className="search-bar__where">{query}</span>
          <span className="search-bar__when">{details}</span>
        </button>
        <IconButton icon="sliders-01" label="Filters" onClick={onFilters} />
      </div>
    </div>
  );
}
