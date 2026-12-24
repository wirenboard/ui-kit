import { type ReactNode } from 'react';
import { type IconComponent } from '@/icons/types';

export type NavigationStatus = 'connected' | 'disconnected' | 'reconnecting';

export interface NavigationLink {
  id?: string;
  // Ready to show, already translated.
  label: string;
  url?: string;
  // `false` hides the item.
  isShow?: boolean;
  // `url` leads outside the application: a plain anchor instead of the router link.
  isExternal?: boolean;
  // Only together with `isExternal`.
  openInNewTab?: boolean;
}

export interface NavigationItem extends NavigationLink {
  icon?: IconComponent;
  // An item without `url` and visible children is not rendered.
  children?: NavigationLink[];
}

export interface NavigationAction {
  id?: string;
  label: string;
  icon?: IconComponent;
  // Red on hover, e.g. for sign out.
  isDanger?: boolean;
  // Whether the panel the action toggles is open.
  isExpanded?: boolean;
  onClick: () => void;
}

export interface NavigationProps {
  /** Menu items with one level of nesting. Filter them by rights and translate in the application. */
  items: NavigationItem[];
  /** Path of the current page, e.g. `location.pathname`. The item with the longest matching `url` is active. */
  currentPath?: string;
  /** Logo of the expanded menu. */
  logo?: ReactNode;
  /** Logo of the compact menu. */
  logoCompact?: ReactNode;
  /** Where the logo leads. */
  homeUrl?: string;
  /** Connection to the server: a line under the logo, a dot in the compact menu. */
  status?: NavigationStatus;
  /** Name of the installation, shown instead of the status text; the status becomes a dot next to it. */
  description?: string;
  /** Buttons at the bottom: sign out, debug console. */
  actions?: NavigationAction[];
  /** Ids of the submenus open at the start. The submenu of the current page opens by itself. */
  defaultOpenedItems?: string[];
  /** Compact menu with icons only, controlled. Ignored on tablets and phones, where the menu is a top bar. */
  isCompact?: boolean;
  /** Initial state of the uncontrolled compact mode. */
  defaultCompact?: boolean;
  /** Called on a click on the collapse button, e.g. to save the choice. */
  onCompactChange?: (_isCompact: boolean) => void;
  /** Whether the collapse button is shown. */
  isCollapsible?: boolean;
  className?: string;
}
