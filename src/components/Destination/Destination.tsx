import type { ButtonHTMLAttributes } from 'react';
import './Destination.css';

export type DestinationProps = {
  label?: string;
  /** Not in Figma yet: the photo is an image fill in Figma, not a property. */
  imageSrc?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

// Nuzul / Destination: a place photo with its name, for browsing destinations.
export function Destination({ label = 'Liwa', imageSrc, className, type = 'button', ...rest }: DestinationProps) {
  return (
    <button type={type} className={['destination', className].filter(Boolean).join(' ')} {...rest}>
      <span className="destination__photo">{imageSrc && <img className="destination__image" src={imageSrc} alt="" />}</span>
      <span className="destination__label">{label}</span>
    </button>
  );
}
