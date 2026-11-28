import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import './IconButton.css';

export type IconButtonProps = {
  icon?: IconName;
  /** Not in Figma yet: the accessible name, because the button has no visible text. */
  label: string;
  /** Not in Figma yet: on/off state for a toggle such as Save. */
  pressed?: boolean;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'aria-pressed'>;

export function IconButton({ icon = 'bell-01', label, pressed, className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      className={['icon-button', pressed && 'icon-button--pressed', className].filter(Boolean).join(' ')}
      aria-label={label}
      aria-pressed={pressed}
      {...rest}
    >
      <Icon name={icon} filled={pressed} className="icon-button__icon" />
    </button>
  );
}
