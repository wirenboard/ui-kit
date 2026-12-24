import { type MouseEventHandler, type ReactNode, type Ref } from 'react';
import { type NavigationItem, type NavigationLink } from '../../types';

export interface MenuLinkProps {
  item: NavigationLink;
  isActive?: boolean;
  className?: string;
  // Name for assistive technologies when the visible text is hidden.
  ariaLabel?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
  ref?: Ref<HTMLElement>;
  onClick?: MouseEventHandler<HTMLElement>;
  children?: ReactNode;
}

export interface MenuItemProps {
  item: NavigationItem;
  activeLink?: NavigationLink;
  isCompact: boolean;
  isOpened: boolean;
  onOpenedChange: (_isOpened: boolean) => void;
  // A link was followed.
  onNavigate: () => void;
}
