import type { ButtonHTMLAttributes } from 'react';
import './MapPricePin.css';

export type MapPricePinProps = {
  /** The stay's price, for example "AED 1,850". */
  price?: string;
  /** Selected=True: the stay shown in the Map Stay Card. */
  selected?: boolean;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed'>;

// Map Price Pin: a stay's price on the map. Tap it to show the stay.
export function MapPricePin({ price = 'AED 980', selected = false, className, type = 'button', ...rest }: MapPricePinProps) {
  return (
    <button
      type={type}
      className={['map-price-pin', selected && 'map-price-pin--selected', className].filter(Boolean).join(' ')}
      aria-pressed={selected}
      {...rest}
    >
      {price}
    </button>
  );
}
