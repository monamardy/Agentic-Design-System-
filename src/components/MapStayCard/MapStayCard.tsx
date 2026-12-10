import { StayRow, type StayRowProps } from '../StayRow/StayRow';
import './MapStayCard.css';

export type MapStayCardProps = {
  /** Dims the text and star, as in Figma's Disabled state. */
  disabled?: boolean;
} & StayRowProps;

// Map Stay Card: the stay of the selected pin, shown over the map. It wraps a Stay Row.
export function MapStayCard({ disabled = false, className, ...stay }: MapStayCardProps) {
  return (
    <article className={['map-stay-card', disabled && 'map-stay-card--disabled', className].filter(Boolean).join(' ')}>
      <StayRow {...stay} />
    </article>
  );
}
