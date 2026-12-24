import classNames from 'classnames';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import ChevronRightIcon from '@/assets/icons/chevron-right.svg';
import MenuIcon from '@/assets/icons/menu.svg';
import { MIN_LAPTOP_WIDTH } from '@/common/breakpoints';
import { useMediaQuery } from '@/common/use-media-query';
import { Icon, IconSize } from '@/components/icon';
import { Tooltip } from '@/components/tooltip';
import { useLinkComponent, useTranslation } from '@/provider/hooks';
import { MenuItem } from './components/menu-item';
import { NavigationStatusBadge } from './components/navigation-status';
import { type NavigationProps } from './types';
import { findActiveItem, getItemKey, getVisibleItems } from './utils';
import './styles.css';

const COLLAPSE_ANIMATION_MS = 200;

export const Navigation = ({
  items,
  currentPath,
  logo,
  logoCompact = logo,
  homeUrl = '/',
  status,
  description,
  actions = [],
  defaultOpenedItems = [],
  isCompact: controlledCompact,
  defaultCompact = false,
  onCompactChange,
  isCollapsible = true,
  className,
}: NavigationProps) => {
  const { t } = useTranslation();
  const LinkComponent = useLinkComponent();
  const containerId = useId();
  const isSideMenu = useMediaQuery(`(min-width: ${MIN_LAPTOP_WIDTH}px)`);
  const [innerCompact, setInnerCompact] = useState(defaultCompact);
  const [isCollapseAnimating, setIsCollapseAnimating] = useState(false);
  const collapseTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [isMobileMenuOpened, setIsMobileMenuOpened] = useState(false);

  const isCompact = isSideMenu && (controlledCompact ?? innerCompact);

  const visibleItems = useMemo(() => getVisibleItems(items), [items]);
  const active = useMemo(() => findActiveItem(visibleItems, currentPath), [visibleItems, currentPath]);
  const activeParentKey = active.parent && getItemKey(active.parent);
  // Open from the first render: a submenu revealed later is scrolled into view.
  const [openedItems, setOpenedItems] = useState(() => (
    activeParentKey ? [...defaultOpenedItems, activeParentKey] : defaultOpenedItems
  ));

  const setItemOpened = (key: string, isOpened: boolean) => setOpenedItems((prev) => (
    isOpened ? [...prev.filter((item) => item !== key), key] : prev.filter((item) => item !== key)
  ));

  useEffect(() => {
    if (activeParentKey) {
      setItemOpened(activeParentKey, true);
    }
  }, [activeParentKey, currentPath]);

  useEffect(() => setIsMobileMenuOpened(false), [isSideMenu, currentPath]);

  useEffect(() => {
    if (!isMobileMenuOpened) {
      return;
    }
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setIsMobileMenuOpened(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpened]);

  useEffect(() => () => clearTimeout(collapseTimeoutRef.current), []);

  const toggleCompact = () => {
    setInnerCompact(!isCompact);
    onCompactChange?.(!isCompact);

    setIsCollapseAnimating(true);
    clearTimeout(collapseTimeoutRef.current);
    collapseTimeoutRef.current = setTimeout(() => setIsCollapseAnimating(false), COLLAPSE_ANIMATION_MS);
  };

  const closeMobileMenu = () => setIsMobileMenuOpened(false);
  const shownLogo = isCompact ? logoCompact : logo;

  return (
    <>
      <nav
        aria-label={t('navigation.labels.menu')}
        className={classNames('navigation', className, {
          'navigation-compact': isCompact,
          'navigation-collapseAnimating': isCollapseAnimating,
        })}
      >
        <div className="navigation-header">
          <button
            type="button"
            className="navigation-mobileButton"
            aria-label={t('navigation.buttons.open-mobile')}
            aria-expanded={isMobileMenuOpened}
            aria-controls={containerId}
            onClick={() => setIsMobileMenuOpened(!isMobileMenuOpened)}
          >
            <Icon icon={MenuIcon} size={IconSize.Large} />
          </button>

          {shownLogo && (
            <LinkComponent
              to={homeUrl}
              aria-label={t('navigation.labels.home')}
              className="navigation-logoLink"
              draggable={false}
              onClick={closeMobileMenu}
            >
              <span className={isCompact ? 'navigation-logoCompact' : 'navigation-logo'}>{shownLogo}</span>
            </LinkComponent>
          )}
        </div>

        {(status || description) && (
          <NavigationStatusBadge status={status} description={description} isCompact={isCompact} />
        )}

        {isCollapsible && (
          <button
            type="button"
            className={classNames('navigation-toggle', { 'navigation-toggleIconRotated': !isCompact })}
            aria-label={t(isCompact ? 'navigation.buttons.expand' : 'navigation.buttons.collapse')}
            onClick={toggleCompact}
          >
            <Icon icon={ChevronRightIcon} />
          </button>
        )}

        <div
          id={containerId}
          className={classNames('navigation-container', { 'navigation-containerMobile': isMobileMenuOpened })}
        >
          <div className="navigation-scrollArea">
            <ul className="navigation-list">
              {visibleItems.map((item) => {
                const key = getItemKey(item);
                return (
                  <MenuItem
                    key={key}
                    item={item}
                    activeLink={active.link}
                    isCompact={isCompact}
                    isOpened={openedItems.includes(key)}
                    onOpenedChange={(isOpened) => setItemOpened(key, isOpened)}
                    onNavigate={closeMobileMenu}
                  />
                );
              })}
            </ul>
          </div>

          {!!actions.length && (
            <div className={classNames('navigation-actions', { 'navigation-actionsMultiple': actions.length > 1 })}>
              {actions.map(({ id, label, icon, isDanger, isExpanded, onClick }) => (
                <Tooltip
                  key={id ?? label}
                  text={isCompact ? label : null}
                  placement="right"
                  className="navigation-tooltip"
                >
                  <button
                    type="button"
                    className={classNames('menuItem-link', { 'navigation-actionDanger': isDanger })}
                    aria-label={isCompact ? label : undefined}
                    aria-expanded={isExpanded}
                    onClick={() => {
                      closeMobileMenu();
                      onClick();
                    }}
                  >
                    {icon && <Icon icon={icon} />}
                    {!isCompact && label}
                  </button>
                </Tooltip>
              ))}
            </div>
          )}
        </div>
      </nav>
      {isMobileMenuOpened && <div className="navigation-overlay" onClick={closeMobileMenu} />}
    </>
  );
};
