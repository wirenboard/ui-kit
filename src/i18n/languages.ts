import enTranslations from './locales/en';
import ruTranslations from './locales/ru';
import { type Language } from './types';

export const en: Language = {
  code: 'en',
  label: 'English',
  translations: enTranslations,
};

export const ru: Language = {
  code: 'ru',
  label: 'Русский',
  translations: ruTranslations,
};

export const defaultLanguages: Language[] = [en, ru];

const normalize = (code: string | null | undefined) => code?.toLowerCase() ?? '';

export const findLanguage = (languages: Language[], code: string | null | undefined): Language | undefined =>
  languages.find((language) => normalize(language.code) === normalize(code))
  ?? languages.find((language) => normalize(language.code) === normalize(code).split('-')[0]);
