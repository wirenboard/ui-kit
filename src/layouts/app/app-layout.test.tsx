// @vitest-environment happy-dom
import { render, screen } from '@testing-library/react';
import { AppLayout } from './app-layout';

describe('AppLayout', () => {
  test('renders navigation, page content and panel', () => {
    render(
      <AppLayout navigation={<nav>Menu</nav>} panel={<aside>Console</aside>}>
        Page
      </AppLayout>,
    );
    expect(screen.getByText('Menu')).toBeDefined();
    expect(screen.getByRole('main').textContent).toBe('Page');
    expect(screen.getByText('Console')).toBeDefined();
  });

  test('puts the panel on the right only when there is a panel', () => {
    const { container, rerender } = render(<AppLayout panelPosition="right">x</AppLayout>);
    expect(container.querySelector('.defaultLayout-consoleRight')).toBeNull();

    rerender(<AppLayout panel={<aside />} panelPosition="right">x</AppLayout>);
    expect(container.querySelector('.defaultLayout-consoleRight')).toBeTruthy();
  });

  test('fullscreen mode marks the page wrapper', () => {
    render(<AppLayout isFullscreen>x</AppLayout>);
    expect(screen.getByRole('main').classList.contains('defaultLayout-pageWrapperHmi')).toBe(true);
  });
});
