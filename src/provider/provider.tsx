import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { defaultLanguages, en, findLanguage } from '@/i18n/languages';
import { AnchorLink, createTranslate, UiKitContext } from './context';
import { type ResolvedTheme, type UiKitContextValue, type UiKitProviderProps } from './types';
import '@/assets/styles/index.css';

const darkSchemeQuery = '(prefers-color-scheme: dark)';

const subscribeToColorScheme = (onChange: () => void) => {
  const query = window.matchMedia?.(darkSchemeQuery);
  query?.addEventListener('change', onChange);
  return () => query?.removeEventListener('change', onChange);
};

const getPrefersDark = () => !!window.matchMedia?.(darkSchemeQuery).matches;

export const UiKitProvider = ({
  theme = 'light',
  locale,
  languages = defaultLanguages,
  translations,
  linkComponent = AnchorLink,
  themeTarget = 'document',
  children,
}: UiKitProviderProps) => {
  const prefersDark = useSyncExternalStore(subscribeToColorScheme, getPrefersDark, () => false);
  const resolvedTheme: ResolvedTheme = theme === 'system' ? (prefersDark ? 'dark' : 'light') : theme;

  const language = findLanguage(languages, locale) ?? languages[0];

  const value = useMemo<UiKitContextValue>(() => ({
    theme,
    resolvedTheme,
    language,
    languages,
    t: createTranslate({ ...en.translations, ...language.translations, ...translations }),
    LinkComponent: linkComponent,
  }), [theme, resolvedTheme, language, languages, translations, linkComponent]);

  useEffect(() => {
    if (themeTarget !== 'document') {
      return;
    }
    const root = document.documentElement;
    const previous = root.getAttribute('data-theme');
    root.setAttribute('data-theme', resolvedTheme);
    return () => {
      if (previous) {
        root.setAttribute('data-theme', previous);
      } else {
        root.removeAttribute('data-theme');
      }
    };
  }, [resolvedTheme, themeTarget]);

  useEffect(() => {
    if (themeTarget === 'document') {
      document.documentElement.lang = language.code;
    }
  }, [language.code, themeTarget]);

  return (
    <UiKitContext.Provider value={value}>
      {themeTarget === 'wrapper' ? (
        <div className="wb-themeScope" data-theme={resolvedTheme} lang={language.code}>
          {children}
          <div className="floating" />
        </div>
      ) : (
        <>
          {children}
          <div className="floating" />
        </>
      )}
    </UiKitContext.Provider>
  );
};
