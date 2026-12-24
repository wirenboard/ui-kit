import { type NavigationItem } from './types';
import { findActiveItem, getVisibleItems } from './utils';

const items: NavigationItem[] = [
  {
    label: 'Dashboards',
    children: [{ label: 'List', url: '/dashboards' }, { label: 'Boiler', url: '/dashboards/boiler?fullscreen' }],
  },
  { label: 'Home', url: '/' },
  { label: 'Rules', url: '/rules' },
  { label: 'Docs', url: '/docs', isExternal: true },
];

describe('findActiveItem', () => {
  const find = (path?: string) => findActiveItem(items, path);

  test('takes the most specific item', () => {
    expect(find('/dashboards/boiler').link.label).toBe('Boiler');
    expect(find('/dashboards/boiler').parent.label).toBe('Dashboards');
    expect(find('/dashboards').link.label).toBe('List');
  });

  test('matches nested pages by whole segments', () => {
    expect(find('/rules/edit/1').link.label).toBe('Rules');
    expect(find('/rules-old').link).toBeUndefined();
  });

  test('the root matches only itself', () => {
    expect(find('/').link.label).toBe('Home');
    expect(find('/unknown').link).toBeUndefined();
  });

  test('skips external links and an empty path', () => {
    expect(find('/docs').link).toBeUndefined();
    expect(find().link).toBeUndefined();
  });
});

describe('getVisibleItems', () => {
  test('drops hidden items and headings without visible children', () => {
    const result = getVisibleItems([
      { label: 'Hidden', url: '/a', isShow: false },
      { label: 'Empty', children: [{ label: 'x', url: '/x', isShow: false }] },
      { label: 'Shown', children: [{ label: 'y', url: '/y' }, { label: 'z', url: '/z', isShow: false }] },
    ]);
    expect(result.map(({ label }) => label)).toEqual(['Shown']);
    expect(result[0].children).toHaveLength(1);
  });
});
