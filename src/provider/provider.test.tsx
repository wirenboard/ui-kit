// @vitest-environment happy-dom
import { render, screen } from '@testing-library/react';
import { useContext } from 'react';
import { en } from '@/i18n/languages';
import { UiKitContext } from './context';
import { UiKitProvider } from './provider';

// The test setup mocks useTranslation, so the context is read directly here.
const Probe = () => {
  const { t, resolvedTheme, language } = useContext(UiKitContext);
  return (
    <span data-testid="probe">
      {`${resolvedTheme}|${language.code}|${t('modal.labels.cancel')}|${t('common.buttons.sort', { column: 'Name' })}`}
    </span>
  );
};

describe('UiKitProvider', () => {
  afterEach(() => document.documentElement.removeAttribute('data-theme'));

  test('puts the theme on <html> and translates with the chosen language', () => {
    render(<UiKitProvider theme="dark" locale="ru"><Probe /></UiKitProvider>);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(screen.getByTestId('probe').textContent).toBe('dark|ru|Отмена|Сортировать по столбцу "Name"');
  });

  test('a regional code picks the base language; an unknown one falls back to the first language', () => {
    const { rerender } = render(<UiKitProvider locale="ru-RU"><Probe /></UiKitProvider>);
    expect(screen.getByTestId('probe').textContent).toContain('|ru|');

    rerender(<UiKitProvider locale="de"><Probe /></UiKitProvider>);
    expect(screen.getByTestId('probe').textContent).toContain('|en|');
  });

  test('strings missing in a custom language come from English, overrides win', () => {
    const de = { code: 'de', label: 'Deutsch', translations: { 'modal.labels.cancel': 'Abbrechen' } };
    const { rerender } = render(<UiKitProvider locale="de" languages={[de]}><Probe /></UiKitProvider>);
    const englishSort = en.translations['common.buttons.sort'].replace('{{column}}', 'Name');
    expect(screen.getByTestId('probe').textContent).toBe(`light|de|Abbrechen|${englishSort}`);

    rerender(
      <UiKitProvider locale="de" languages={[de]} translations={{ 'modal.labels.cancel': 'Nein' }}>
        <Probe />
      </UiKitProvider>,
    );
    expect(screen.getByTestId('probe').textContent).toContain('|Nein|');
  });

  test('wrapper mode scopes the theme to a div and leaves <html> alone', () => {
    const { container } = render(<UiKitProvider theme="bootstrap" themeTarget="wrapper"><Probe /></UiKitProvider>);
    expect(container.querySelector('[data-theme="bootstrap"]')).toBeTruthy();
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });

  test('renders the root for floating elements', () => {
    render(<UiKitProvider><Probe /></UiKitProvider>);
    expect(document.querySelector('.floating')).toBeTruthy();
  });
});
