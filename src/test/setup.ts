import '@testing-library/jest-dom/vitest';
import type * as hooks from '@/provider/hooks';

// Components are tested against translation keys, not against the texts of a particular language.
vi.mock('@/provider/hooks', async (importOriginal) => {
  const original = await importOriginal<typeof hooks>();
  const { en } = await import('@/i18n/languages');
  const t = (key: string) => key;
  return {
    ...original,
    useTranslation: () => ({ t, i18n: { language: 'en' }, language: en }),
  };
});
