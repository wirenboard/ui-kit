import { createContext, createElement } from 'react';
import { defaultLanguages, en } from '@/i18n/languages';
import { type TranslationParams } from '@/i18n/types';
import { type LinkComponent, type UiKitContextValue } from './types';

export const interpolate = (template: string, params?: TranslationParams) => (
  params
    ? template.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, name) => (name in params ? String(params[name]) : match))
    : template
);

export const createTranslate = (translations: Record<string, string>) => (
  (key: string, params?: TranslationParams) => interpolate(translations[key] ?? key, params)
);

export const AnchorLink: LinkComponent = ({ to, ...rest }) => createElement('a', { href: to, ...rest });

export const UiKitContext = createContext<UiKitContextValue>({
  theme: 'light',
  resolvedTheme: 'light',
  language: en,
  languages: defaultLanguages,
  t: createTranslate(en.translations),
  LinkComponent: AnchorLink,
});
