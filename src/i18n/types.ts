import { type DayPickerLocale } from '@daypicker/react';
import type en from './locales/en';

export type TranslationKey = keyof typeof en;

export type Translations = Record<TranslationKey, string>;

export type TranslationParams = Record<string, string | number>;

// `string & Record<never, never>` keeps the autocompletion of known keys while allowing any string.
export type TranslateFn = (key: TranslationKey | (string & Record<never, never>), params?: TranslationParams) => string;

export interface Language {
  code: string;
  // Shown in language pickers, in the language itself.
  label: string;
  // Missing strings fall back to English.
  translations: Partial<Translations>;
  // Calendar locale of the date picker; built in for en and ru.
  dayPickerLocale?: DayPickerLocale;
  // date-fns pattern of a numeric date, the date input mask is derived from it; built in for en and ru.
  dateFormat?: string;
}
