import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import './Button.css';

export type ButtonProps = {
  size?: 'md' | 'lg';
  hierarchy?: 'Primary' | 'Link Color';
  showIconLeading?: boolean;
  iconLeading?: IconName;
  showIconTrailing?: boolean;
  iconTrailing?: IconName;
  /** The label. The Figma Button has no Text property, so it is the children. */
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

// State (Hover, Pressed, Focus, Disabled) is CSS, not a prop. Disabled uses the native attribute.
export function Button({
  size = 'md',
  hierarchy = 'Link Color',
  showIconLeading = false,
  iconLeading,
  showIconTrailing = false,
  iconTrailing,
  children,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  const variant = hierarchy === 'Primary' ? 'primary' : 'link';
  return (
    <button
      type={type}
      className={['button', `button--${variant}`, `button--${size}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {showIconLeading && iconLeading && <Icon name={iconLeading} className="button__icon" />}
      <span className="button__label">{children}</span>
      {showIconTrailing && iconTrailing && <Icon name={iconTrailing} className="button__icon" />}
    </button>
  );
}
