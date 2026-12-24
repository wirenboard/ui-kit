import { fireEvent, render, screen, within } from '@/test/render';
import { Navigation } from './navigation';
import { type NavigationItem } from './types';

const items: NavigationItem[] = [
  { id: 'dash', label: 'Dashboards', children: [{ label: 'Boiler', url: '/dash/boiler' }] },
  { label: 'Devices', url: '/devices' },
  { id: 'ext', label: 'External', url: 'https://example.com', isExternal: true, openInNewTab: true },
];

const setWidth = (width: number) => {
  vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
    matches: width >= Number(/min-width: (\d+)px/.exec(query)?.[1] ?? Infinity),
    addEventListener: () => {},
    removeEventListener: () => {},
  }) as unknown as MediaQueryList);
};

describe('Navigation', () => {
  beforeEach(() => {
    setWidth(1400);
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('marks the current page and opens its submenu', () => {
    render(<Navigation items={items} currentPath="/dash/boiler" />);
    expect(screen.getByRole('link', { name: 'Boiler' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Dashboards' })).toHaveAttribute('aria-expanded', 'true');
    expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
  });

  test('toggles a submenu', () => {
    render(<Navigation items={items} />);
    const heading = screen.getByRole('button', { name: 'Dashboards' });
    expect(screen.queryByText('Boiler')).toBeNull();
    fireEvent.click(heading);
    expect(screen.getByText('Boiler')).toBeInTheDocument();
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
    fireEvent.click(heading);
    expect(screen.queryByText('Boiler')).toBeNull();
  });

  test('opens an external link in a new tab', () => {
    render(<Navigation items={items} />);
    const link = screen.getByRole('link', { name: 'External' });
    expect(link).toHaveAttribute('target', 'ext');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('uses the router link for internal pages', () => {
    const linkComponent = ({ to, children }) => <a href={`#${to}`}>{children}</a>;
    render(<Navigation items={items} />, { providerProps: { linkComponent } });
    expect(screen.getByRole('link', { name: 'Devices' })).toHaveAttribute('href', '#/devices');
  });

  test('collapses by itself and reports it', () => {
    const onCompactChange = vi.fn();
    const { container } = render(<Navigation items={items} onCompactChange={onCompactChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'navigation.buttons.collapse' }));
    expect(onCompactChange).toHaveBeenCalledWith(true);
    expect(container.querySelector('.navigation-compact')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'navigation.buttons.expand' })).toBeInTheDocument();
  });

  test('stays as is when controlled', () => {
    const { container } = render(<Navigation items={items} isCompact={false} />);
    fireEvent.click(screen.getByRole('button', { name: 'navigation.buttons.collapse' }));
    expect(container.querySelector('.navigation-compact')).toBeNull();
  });

  test('shows a submenu of the compact menu in a popup', () => {
    render(<Navigation items={items} currentPath="/dash/boiler" isCompact />);
    const heading = screen.getByRole('button', { name: 'Dashboards' });
    expect(heading).toHaveClass('menuItem-linkActive');
    expect(heading).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(heading);
    expect(heading).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(screen.getByRole('link', { name: 'Boiler' }));
    expect(screen.queryByText('Boiler')).toBeNull();
  });

  test('ignores the compact mode on narrow screens; the menu closes by Escape and by a link', () => {
    setWidth(800);
    const { container } = render(<Navigation items={items} isCompact />);
    const burger = screen.getByRole('button', { name: 'navigation.buttons.open-mobile' });
    expect(container.querySelector('.navigation-compact')).toBeNull();

    fireEvent.click(burger);
    expect(burger).toHaveAttribute('aria-expanded', 'true');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(burger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(burger);
    fireEvent.click(screen.getByRole('link', { name: 'Devices' }));
    expect(burger).toHaveAttribute('aria-expanded', 'false');
  });

  test('shows the status and the description', () => {
    const { rerender } = render(<Navigation items={items} status="connected" />);
    expect(screen.getByText('navigation.connection.connected')).toBeInTheDocument();
    rerender(<Navigation items={items} status="reconnecting" description="Boiler room" />);
    const status = within(screen.getByRole('status'));
    expect(status.getByText('Boiler room')).toBeInTheDocument();
    expect(status.getByRole('img', { name: 'navigation.connection.reconnecting' })).toBeInTheDocument();
  });

  test('renders actions', () => {
    const onClick = vi.fn();
    render(<Navigation items={items} actions={[{ label: 'Debug', isExpanded: true, onClick }]} />);
    const button = screen.getByRole('button', { name: 'Debug' });
    expect(button).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalled();
  });
});
