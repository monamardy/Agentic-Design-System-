import type { HTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import './StayRow.css';

export type StayRowProps = {
  name?: string;
  description?: string;
  rating?: string;
  reviews?: string;
  price?: string;
  total?: string;
  /** Not in Figma yet: the photo is an image fill in Figma, not a property. */
  imageSrc?: string;
  imageAlt?: string;
} & HTMLAttributes<HTMLElement>;

// Nuzul / Stay Row: a stay as a compact list row, for search results.
export function StayRow({
  name = 'Bayt Al Bahr',
  description = 'Villa, 3 bedrooms',
  rating = '4.92',
  reviews = '86',
  price = 'AED 1,850',
  total = 'AED 6,090 total',
  imageSrc,
  imageAlt = '',
  className,
  ...rest
}: StayRowProps) {
  return (
    <article className={['stay-row', className].filter(Boolean).join(' ')} {...rest}>
      <div className="stay-row__photo">{imageSrc && <img className="stay-row__image" src={imageSrc} alt={imageAlt} />}</div>
      <div className="stay-row__details">
        <div className="stay-row__text">
          <h3 className="stay-row__name">{name}</h3>
          <p className="stay-row__description">{description}</p>
          <p className="stay-row__rating">
            <Icon name="star-01" className="stay-row__star" />
            <span className="stay-row__score">{rating}</span>
            <span className="stay-row__muted" aria-label={`${reviews} reviews`}>({reviews})</span>
          </p>
        </div>
        <div className="stay-row__price">
          <p className="stay-row__per-night"><span className="stay-row__amount">{price}</span> <span className="stay-row__muted">night</span></p>
          <p className="stay-row__total">{total}</p>
        </div>
      </div>
    </article>
  );
}
