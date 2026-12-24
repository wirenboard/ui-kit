import path from 'node:path';
import { type StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    {
      name: '@storybook/addon-docs',
      // Markdown tables in MDX.
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {
      // The library build config (vite.config.ts) externalizes CSS and emits types — not for Storybook.
      builder: { viteConfigPath: path.resolve(import.meta.dirname, 'vite.config.ts') },
    },
  },
  core: { disableTelemetry: true },
  // No onboarding checklist in the sidebar and in the menu.
  features: { sidebarOnboardingChecklist: false, menuOnboardingChecklist: false },
  // The order of the sidebar; what is not listed goes by the alphabet.
  storySorts: [{
    method: 'alphabetical',
    order: ['Introduction', 'Foundations', ['Visual style'], 'Components', 'Layouts'],
  }],
  staticDirs: [{ from: '../src/assets/images', to: '/images' }],
  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },
};

export default config;
