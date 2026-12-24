import classNames from 'classnames';
import { forwardRef } from 'react';
import { useLinkComponent } from '@/provider/hooks';
import { type MenuLinkProps } from './types';
import './styles.css';

// A router link, a plain anchor for an external address or a button when there is nowhere to go.
export const MenuLink = forwardRef<HTMLElement, Omit<MenuLinkProps, 'ref'>>(({
  item, isActive, className, ariaLabel, ariaExpanded, ariaControls, onClick, children,
}, ref: any) => {
  const LinkComponent = useLinkComponent();

  const props = {
    ref,
    onClick,
    className: classNames('menuItem-link', className, { 'menuItem-linkActive': isActive }),
    'aria-label': ariaLabel,
    'aria-expanded': ariaExpanded,
    'aria-controls': ariaControls,
  };

  if (!item.url) {
    return <button type="button" {...props}>{children}</button>;
  }

  if (item.isExternal) {
    return (
      <a
        {...props}
        href={item.url}
        draggable={false}
        {...(item.openInNewTab ? { target: item.id || '_blank', rel: 'noopener noreferrer' } : null)}
      >
        {children}
      </a>
    );
  }

  return (
    <LinkComponent {...props} to={item.url} draggable={false} aria-current={isActive ? 'page' : undefined}>
      {children}
    </LinkComponent>
  );
});

MenuLink.displayName = 'MenuLink';
