import { createContext, type PropsWithChildren, useContext } from 'react';
import { useTranslation } from '@/provider/hooks';

export type DocsLocale = 'en' | 'ru';

export const toDocsLocale = (locale?: string): DocsLocale => (locale === 'ru' ? 'ru' : 'en');

// The language of MDX pages: they are rendered outside stories, without UiKitProvider.
export const DocsLocaleContext = createContext<DocsLocale>('en');

// Parts of an MDX page shown in one language; what is outside them is common.
export const En = ({ children }: PropsWithChildren) => (useContext(DocsLocaleContext) === 'en' ? children : null);
export const Ru = ({ children }: PropsWithChildren) => (useContext(DocsLocaleContext) === 'ru' ? children : null);

// Texts of the documentation stories: picks one by the language of the toolbar.
export const useDocsText = () => {
  const locale = toDocsLocale(useTranslation().i18n.language);
  return <T>(en: T, ru: T): T => (locale === 'ru' ? ru : en);
};

// A `docs.description` in both languages. Storybook reads it once, as a Markdown string, so it holds both
// texts and docs.css hides the one of the other language.
export const docsDescription = (en: string, ru: string) => (
  `<span class="docs-textEn" lang="en">${en}</span><span class="docs-textRu" lang="ru">${ru}</span>`
);
