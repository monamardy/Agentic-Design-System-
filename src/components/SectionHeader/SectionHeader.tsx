import type { HTMLAttributes } from 'react';
import { Button } from '../Button/Button';
import './SectionHeader.css';

export type SectionHeaderProps = {
  title?: string;
  /** The text of the Button (Link Color) on the right. */
  actionLabel?: string;
  /** Not in Figma yet: hide the action when a section has nothing more to show. */
  showAction?: boolean;
  /** Not in Figma yet: what the action does. */
  onAction?: () => void;
} & HTMLAttributes<HTMLDivElement>;

// Section Header: a section title (h2) with a text action, such as "See all". Not the screen title.
export function SectionHeader({
  title = 'Stays for you',
  actionLabel = 'See all',
  showAction = true,
  onAction,
  className,
  ...rest
}: SectionHeaderProps) {
  return (
    <div className={['section-header', className].filter(Boolean).join(' ')} {...rest}>
      <h2 className="section-header__title">{title}</h2>
      {showAction && <Button size="md" hierarchy="Link Color" onClick={onAction}>{actionLabel}</Button>}
    </div>
  );
}
