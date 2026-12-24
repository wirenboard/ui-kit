import {
  arrow, autoUpdate, flip, FloatingArrow, offset, shift, useDismiss, useFloating, useInteractions,
} from '@floating-ui/react';
import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '@/components/icon';
import { Tooltip } from '@/components/tooltip';
import { getItemKey } from '../../utils';
import { MenuLink } from './menu-link';
import { type MenuItemProps } from './types';
import './styles.css';

export const MenuItem = ({ item, activeLink, isCompact, isOpened, onOpenedChange, onNavigate }: MenuItemProps) => {
  const submenuId = useId();
  const arrowRef = useRef(null);
  const [isPopupOpened, setIsPopupOpened] = useState(false);
  const hasChildren = !!item.children?.length;
  const isExpanded = hasChildren && (isCompact ? isPopupOpened : isOpened);

  const { refs, floatingStyles, context } = useFloating({
    placement: 'right-start',
    middleware: [offset(8), flip(), shift({ padding: 8 }), arrow({ element: arrowRef, padding: 8 })],
    open: isCompact && isPopupOpened,
    onOpenChange: setIsPopupOpened,
    whileElementsMounted: autoUpdate,
  });
  const { getFloatingProps } = useInteractions([useDismiss(context)]);

  useEffect(() => setIsPopupOpened(false), [isCompact]);

  // Scroll the menu so that the opened items are visible, not only their heading.
  const subListRef = useRef<HTMLUListElement>(null);
  const wasOpenedRef = useRef(isOpened);
  useEffect(() => {
    const isRevealed = isOpened && !wasOpenedRef.current;
    wasOpenedRef.current = isOpened;
    if (isRevealed) {
      subListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [isOpened]);

  // The compact menu hides the submenu, so its heading shows where the user is.
  const isActive = item === activeLink || (isCompact && !!item.children?.includes(activeLink));

  const handleClick = () => {
    if (hasChildren) {
      if (isCompact) {
        setIsPopupOpened(!isPopupOpened);
      } else {
        onOpenedChange(!isOpened);
      }
    }
    if (item.url) {
      onNavigate();
    }
  };

  const handleChildClick = () => {
    setIsPopupOpened(false);
    onNavigate();
  };

  const children = item.children?.map((child) => (
    <li className="menuItem-item" key={getItemKey(child)}>
      <MenuLink item={child} isActive={child === activeLink} onClick={handleChildClick}>{child.label}</MenuLink>
    </li>
  ));

  return (
    <li>
      <Tooltip
        text={isCompact && !isPopupOpened ? item.label : null}
        placement="right"
        className="navigation-tooltip"
        closeOnClick
      >
        <MenuLink
          ref={refs.setReference}
          item={item}
          isActive={isActive}
          className={hasChildren ? 'menuItem-linkWithSubmenu' : undefined}
          ariaLabel={isCompact ? item.label : undefined}
          ariaExpanded={hasChildren ? isExpanded : undefined}
          ariaControls={isExpanded ? submenuId : undefined}
          onClick={handleClick}
        >
          {item.icon && <Icon icon={item.icon} />}
          {!isCompact && item.label}
        </MenuLink>
      </Tooltip>

      {isExpanded && !isCompact && (
        <ul id={submenuId} ref={subListRef} className="navigation-list menuItem-subList">{children}</ul>
      )}

      {isExpanded && isCompact && (
        <div
          id={submenuId}
          ref={refs.setFloating}
          style={floatingStyles}
          className="menuItem-popup"
          {...getFloatingProps()}
        >
          <FloatingArrow ref={arrowRef} context={context} className="menuItem-popupArrow" />
          <ul className="menuItem-popupList">{children}</ul>
        </div>
      )}
    </li>
  );
};
