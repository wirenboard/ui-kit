import { type NavigationProps } from '../../types';

export interface NavigationStatusBadgeProps extends Pick<NavigationProps, 'status' | 'description'> {
  isCompact: boolean;
}
