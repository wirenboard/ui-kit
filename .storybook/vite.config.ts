import { readFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';

const pkg = JSON.parse(readFileSync(path.resolve(import.meta.dirname, '../package.json'), 'utf8'));

export default defineConfig({
  plugins: [svgr({ include: '**/*.svg' })],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, '../src'),
    },
  },
  // Pre-bundled at start: otherwise Vite finds them on the first visit of a story, re-optimizes
  // and the open page fails with "504 Outdated Optimize Dep".
  optimizeDeps: {
    include: [
      ...Object.keys(pkg.dependencies),
      'react-dom/client',
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
      '@storybook/addon-docs/blocks',
      '@storybook/addon-docs > @mdx-js/react',
    ],
  },
});
