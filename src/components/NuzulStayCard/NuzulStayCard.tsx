import type { HTMLAttributes } from 'react';
import { Badge } from '../Badge/Badge';
import { IconButton } from '../IconButton/IconButton';
import { Icon } from '../Icon/Icon';
import './NuzulStayCard.css';

export type NuzulStayCardProps = {
  selected?: boolean;
  showBadge?: boolean;
  badgeLabel?: string;
  name?: string;
  place?: string;
  price?: string;
  /** Not in Figma yet */
  rating?: string;
  /** Not in Figma yet: the photo is an image fill in Figma */
  imageSrc?: string;
  imageAlt?: string;
  /** Not in Figma yet: what happens when the heart is pressed */
  onSelectedChange?: (selected: boolean) => void;
} & Omit<HTMLAttributes<HTMLElement>, 'onChange'>;

const PHOTO_COUNT = 5;

export function NuzulStayCard({
  selected = false,
  showBadge = true,
  badgeLabel = 'Guest favourite',
  name = 'Bayt Al Bahr',
  place = 'Sea-view villa in Dibba',
  price = 'AED 1,850',
  rating = '4.92',
  imageSrc,
  imageAlt = '',
  onSelectedChange,
  className,
  ...rest
}: NuzulStayCardProps) {
  return (
    <article className={['stay-card', className].filter(Boolean).join(' ')} {...rest}>
      <div className="stay-card__photo">
        {imageSrc && <img className="stay-card__image" src={imageSrc} alt={imageAlt} />}
        <div className="stay-card__top">
          <div className="stay-card__badge-slot">{showBadge && <Badge label={badgeLabel} />}</div>
          <IconButton
            icon="heart"
            label={selected ? `Remove ${name} from saved` : `Save ${name}`}
            pressed={selected}
            onClick={() => onSelectedChange?.(!selected)}
          />
        </div>
        <div className="stay-card__indicator" aria-hidden="true">
          {Array.from({ length: PHOTO_COUNT }, (_, i) => (
            <span key={i} className={i === 0 ? 'stay-card__dot stay-card__dot--active' : 'stay-card__dot'} />
          ))}
        </div>
      </div>

      <div className="stay-card__details">
        <div className="stay-card__title-row">
          <h3 className="stay-card__name">{name}</h3>
          <span className="stay-card__rating">
            <Icon name="star-01" className="stay-card__star" />
            <span>{rating}</span>
          </span>
        </div>
        <p className="stay-card__place">{place}</p>
        <p className="stay-card__price">
          <span className="stay-card__amount">{price}</span> <span className="stay-card__unit">night</span>
        </p>
      </div>
    </article>
  );
}
