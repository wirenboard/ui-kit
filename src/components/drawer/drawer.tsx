import { FloatingFocusManager, useFloating } from '@floating-ui/react';
import classNames from 'classnames';
import {
  type MouseEvent,
  type PropsWithChildren,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import CloseIcon from '@/assets/icons/close-circle.svg';
import { Confirm } from '@/components/confirm';
import { Icon, IconSize } from '@/components/icon';
import { useTranslation } from '@/provider/hooks';
import type { DrawerProps, ResponsiveWidth } from './types';
import './styles.css';

function resolveWidth(width: number | ResponsiveWidth): number {
  if (typeof width === 'number') return width;
  const vw = window.innerWidth;
  const breakpoints = Object.keys(width).map(Number).sort((a, b) => b - a);
  for (const bp of breakpoints) {
    if (vw >= bp) return width[bp];
  }
  return width[breakpoints[breakpoints.length - 1]];
}

function useResponsiveWidth(width: number | ResponsiveWidth): number {
  const [resolved, setResolved] = useState(() => resolveWidth(width));

  useEffect(() => {
    if (typeof width === 'number') {
      setResolved(width);
      return;
    }
    const breakpoints = Object.keys(width).map(Number).sort((a, b) => a - b);
    const queries = breakpoints.map((bp) => window.matchMedia(`(min-width: ${bp}px)`));

    const update = () => setResolved(resolveWidth(width));
    update();
    queries.forEach((mq) => mq.addEventListener('change', update));
    return () => queries.forEach((mq) => mq.removeEventListener('change', update));
  }, [width]);

  return resolved;
}

export const Drawer = ({
  children,
  className,
  heading,
  width = 550,
  headerActions,
  footerActions,
  showCloseButton = true,
  isOverlayCloseDisabled,
  isDirty,
  isOpened,
  onClose,
}: PropsWithChildren<DrawerProps>) => {
  const { t } = useTranslation();
  const headingId = useId();
  const { context, refs } = useFloating({ open: isOpened });
  const openerRef = useRef<HTMLElement>(null);
  const [isConfirmingClose, setIsConfirmingClose] = useState(false);
  const resolvedWidth = useResponsiveWidth(width);

  useEffect(() => {
    if (!isOpened) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpened]);

  useLayoutEffect(() => {
    if (isOpened) openerRef.current = document.activeElement as HTMLElement;
  }, [isOpened]);

  // Returned here, not by the focus manager: it skips the return when the focus is in the Confirm that
  // closes together with the drawer. A focus that was moved elsewhere on close is left alone.
  useEffect(() => {
    if (!isOpened) return;
    return () => {
      if (document.activeElement === document.body) {
        openerRef.current?.focus({ preventScroll: true });
      }
    };
  }, [isOpened]);

  const attemptClose = useCallback(() => {
    if (isDirty) {
      setIsConfirmingClose(true);
    } else {
      onClose?.();
    }
  }, [isDirty, onClose]);

  const confirmClose = useCallback(() => {
    setIsConfirmingClose(false);
    onClose?.();
  }, [onClose]);

  const cancelClose = useCallback(() => {
    setIsConfirmingClose(false);
  }, []);

  useEffect(() => {
    if (!isOpened) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const overlays = document.querySelectorAll('.drawer-overlay');
      if (overlays[overlays.length - 1] === refs.floating.current?.closest('.drawer-overlay')) {
        attemptClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpened, attemptClose, refs]);

  const handleOverlayClick = useCallback((e: MouseEvent) => {
    if (!isOverlayCloseDisabled && e.target === e.currentTarget) {
      attemptClose();
    }
  }, [isOverlayCloseDisabled, attemptClose]);

  if (!isOpened) return null;

  return createPortal(
    <div className="drawer-overlay" onClick={handleOverlayClick}>
      <FloatingFocusManager context={context} initialFocus={refs.floating} returnFocus={false} modal>
        <div
          ref={refs.setFloating}
          role="dialog"
          className={classNames('drawer', className)}
          aria-labelledby={headingId}
          aria-modal="true"
          style={{ width: `${resolvedWidth}px` }}
          tabIndex={-1}
          onClick={(e) => e.stopPropagation()}
        >
          <header className="drawer-header">
            <h3 id={headingId} className="drawer-title">
              {heading}
            </h3>
            <div className="drawer-headerActions">
              {headerActions}
              {showCloseButton && (
                <button className="drawer-close" aria-label={t('common.buttons.close')} onClick={attemptClose}>
                  <Icon icon={CloseIcon} size={IconSize.Large} />
                </button>
              )}
            </div>
          </header>

          <div className="drawer-content">
            {children}
          </div>

          {footerActions && (
            <div className="drawer-footer">
              {footerActions}
            </div>
          )}

          <Confirm
            isOpened={isConfirmingClose}
            acceptLabel={t('drawer.labels.discard')}
            confirmCallback={confirmClose}
            closeCallback={cancelClose}
            isOverlayCloseDisabled
          >
            <p>{t('drawer.labels.unsaved-changes')}</p>
          </Confirm>
        </div>
      </FloatingFocusManager>
    </div>,
    document.body,
  );
};
