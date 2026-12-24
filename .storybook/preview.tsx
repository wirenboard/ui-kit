import { type Decorator, type Preview } from '@storybook/react-vite';
import { UiKitProvider } from '../src/provider';
import { type Theme } from '../src/provider/types';
import { LocalizedDocsContainer } from './docs-container';
import { DocsPage } from './docs-page';
import './preview.css';

const withUiKit: Decorator = (story, { globals }) => (
  <UiKitProvider theme={globals.theme as Theme} locale={globals.locale}>
    {story()}
  </UiKitProvider>
);

const preview: Preview = {
  // Every component gets a Docs page: description, examples with source and the props table.
  tags: ['autodocs'],
  decorators: [withUiKit],
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
          { value: 'bootstrap', title: 'Bootstrap' },
          { value: 'system', title: 'System' },
        ],
        dynamicTitle: true,
      },
    },
    locale: {
      description: 'Language',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        items: [
          { value: 'en', title: 'English' },
          { value: 'ru', title: 'Русский' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
    locale: 'en',
  },
  parameters: {
    layout: 'padded',
    controls: {
      matchers: {
        color: /(background|color)$/i,
      },
    },
    backgrounds: { disable: true },
    docs: { container: LocalizedDocsContainer, page: DocsPage },
  },
};

export default preview;
