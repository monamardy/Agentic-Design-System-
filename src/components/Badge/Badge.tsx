import type { HTMLAttributes } from 'react';
import './Badge.css';

export type BadgeProps = {
  label?: string;
} & HTMLAttributes<HTMLSpanElement>;

export function Badge({ label = 'Guest favourite', className, ...rest }: BadgeProps) {
  return (
    <span className={['badge', className].filter(Boolean).join(' ')} {...rest}>
      {label}
    </span>
  );
}
