import { type NavigationItem, type NavigationLink } from './types';

export const getItemKey = ({ id, url, label }: NavigationLink) => id ?? url ?? label;

export const getVisibleItems = (items: NavigationItem[]): NavigationItem[] => (
  items
    .filter(({ isShow }) => isShow !== false)
    .map((item) => ({ ...item, children: item.children?.filter(({ isShow }) => isShow !== false) }))
    .filter(({ url, children }) => url || children?.length)
);

const normalizePath = (url: string) => url.replace(/[?#].*$/, '').replace(/(.)\/+$/, '$1');

const isPathInside = (path: string, url: string) => (
  path === url || (url !== '/' && path.startsWith(`${url}/`))
);

// The most specific item wins: on /dashboards/kitchen it is «Kitchen», not «List» with /dashboards.
export const findActiveItem = (items: NavigationItem[], currentPath?: string) => {
  if (!currentPath) {
    return {};
  }

  const path = normalizePath(currentPath);
  let active: { link?: NavigationLink; parent?: NavigationItem } = {};
  let activeLength = 0;

  const check = (link: NavigationLink, parent?: NavigationItem) => {
    if (!link.url || link.isExternal) {
      return;
    }
    const url = normalizePath(link.url);
    if (url.length > activeLength && isPathInside(path, url)) {
      active = { link, parent };
      activeLength = url.length;
    }
  };

  items.forEach((item) => {
    check(item);
    item.children?.forEach((child) => check(child, item));
  });

  return active;
};
