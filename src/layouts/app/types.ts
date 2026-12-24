import { type ReactNode } from 'react';

export type AppLayoutPanelPosition = 'bottom' | 'right';

export interface AppLayoutProps {
  // Side menu (desktop) / top bar (tablet and mobile).
  navigation?: ReactNode;
  // A panel outside of the scrolling page area, e.g. a console.
  panel?: ReactNode;
  panelPosition?: AppLayoutPanelPosition;
  // Kiosk mode: the page takes the whole screen without paddings and scroll.
  isFullscreen?: boolean;
  className?: string;
  children?: ReactNode;
}
