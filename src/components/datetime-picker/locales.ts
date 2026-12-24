import { type DayPickerLocale } from '@daypicker/react';
import { enGB as dayPickerEn } from '@daypicker/react/locale/en-GB';
import { ru as dayPickerRu } from '@daypicker/react/locale/ru';
import { type Language } from '@/i18n/types';
import { type DateLocaleSettings } from './types';

// Kept here rather than in the language definitions, so date locales are bundled only with the picker.
const builtInDateLocales: Record<string, DateLocaleSettings> = {
  en: { dayPickerLocale: dayPickerEn, dateFormat: 'dd/MM/yyyy' },
  ru: { dayPickerLocale: dayPickerRu, dateFormat: 'dd.MM.yyyy' },
};

export const getDateLocaleSettings = (language: Language): DateLocaleSettings => {
  const builtIn = builtInDateLocales[language.code.toLowerCase().split('-')[0]] ?? builtInDateLocales.en;
  return {
    dayPickerLocale: (language.dayPickerLocale as DayPickerLocale) ?? builtIn.dayPickerLocale,
    dateFormat: language.dateFormat ?? builtIn.dateFormat,
  };
};

export const getDateMask = (dateFormat: string): string => dateFormat.replace(/[a-z]/gi, '0');
