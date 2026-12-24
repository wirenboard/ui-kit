import { type AnchorHTMLAttributes, type ComponentType, type ReactNode, type Ref } from 'react';
import { type Language, type TranslateFn, type Translations } from '@/i18n/types';

export type Theme = 'light' | 'dark' | 'bootstrap' | 'system';

export type ResolvedTheme = Exclude<Theme, 'system'>;

export interface LinkComponentProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  ref?: Ref<HTMLAnchorElement>;
}

// A router link (e.g. react-router's Link) — anything that takes `to` and renders an anchor.
export type LinkComponent = ComponentType<LinkComponentProps>;

export interface UiKitContextValue {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  language: Language;
  languages: Language[];
  t: TranslateFn;
  LinkComponent: LinkComponent;
}

export interface UiKitProviderProps {
  // 'system' follows prefers-color-scheme between light and dark.
  theme?: Theme;
  // Language code; falls back to the first of `languages` when not found.
  locale?: string;
  languages?: Language[];
  // Overrides for built-in strings of the current language.
  translations?: Partial<Translations>;
  linkComponent?: LinkComponent;
  // 'document' puts data-theme on <html> (default, so portals get the theme too);
  // 'wrapper' scopes it to a <div> around children — handy for side-by-side previews.
  themeTarget?: 'document' | 'wrapper';
  children?: ReactNode;
}
