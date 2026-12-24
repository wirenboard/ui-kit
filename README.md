# @wirenboard/ui-kit

React components, icons, the Roboto font, color themes and page layouts of Wiren Board web interfaces.

Storybook with all components, themes and tokens: https://wirenboard.github.io/ui-kit/

## Installation

```sh
npm install @wirenboard/ui-kit
```

`react` and `react-dom` 18 or 19 are peer dependencies. The package is ESM-only and made for Vite
(any bundler that handles CSS imports from `node_modules` works).

## Usage

Wrap the application in `UiKitProvider` once:

```tsx
import { Link } from 'react-router-dom';
import { Button, UiKitProvider } from '@wirenboard/ui-kit';
import { TrashIcon } from '@wirenboard/ui-kit/icons';

export const App = () => (
  <UiKitProvider theme="system" locale="ru" linkComponent={Link}>
    <Button variant="danger" icon={<TrashIcon />} label="Удалить" />
  </UiKitProvider>
);
```

The provider connects the global styles and the font, sets `<html data-theme="…">` (`light`, `dark`,
`bootstrap`; `system` follows the OS), gives the components the language of their built-in strings
(`en`, `ru` or your own) and the router link, and renders the root for tooltips and popups.
Details: the *Introduction* page of the Storybook.

### Entry points

| Import                               | What                                                                 |
|--------------------------------------|----------------------------------------------------------------------|
| `@wirenboard/ui-kit`                 | Provider, components, layouts, breakpoints, logos                    |
| `@wirenboard/ui-kit/icons`           | Icons as React components                                            |
| `@wirenboard/ui-kit/styles.css`      | Global styles and theme variables without React                      |
| `@wirenboard/ui-kit/breakpoints.css` | Custom media (`--max-mobile-width`, …) for `postcss-custom-media`    |
| `@wirenboard/ui-kit/icons/*.svg`, `@wirenboard/ui-kit/images/*.svg` | Raw SVG files                         |

### Tree shaking

The build keeps one module per source file, and each component's module imports its own CSS file. A bundle
gets only the components that are imported, with only their styles.

## Development

```sh
npm install
npm run dev            # Storybook on http://localhost:6006
npm test               # unit tests (vitest, happy-dom)
npm run test:storybook # every story rendered in Chromium (@storybook/addon-vitest); once: npx playwright install chromium
npm run check:types    # tsc
npm run lint           # @wirenboard/eslint
npm run build          # the library into dist/
npm run build:storybook
npm run icons          # regenerate src/icons/index.ts after adding an SVG to src/assets/icons
```

Structure:

- `src/components/<name>/` — a component: `<name>.tsx`, `types.ts`, `styles.css`, tests, stories.
- `src/layouts/` — `AppLayout`, `PageLayout`, `AuthLayout` / `LoginForm`.
- `src/provider/` — `UiKitProvider` and its hooks; `src/i18n/` — built-in strings.
- `src/assets/` — icons, fonts, images, global styles and themes (`styles/themes/*.css`).
  Most icons come from [Tabler Icons](https://tabler.io/icons) (MIT, `src/assets/icons/LICENSE-tabler`).
- `src/docs/` — the Foundations pages of the Storybook.

## Releases

Commits to `main` follow [Conventional Commits](https://www.conventionalcommits.org/): `fix:` → patch,
`feat:` → minor, `feat!:` / `BREAKING CHANGE:` → major (minor while the version is `0.x`).

On every push to `main` the *Release* workflow checks the code, deploys the Storybook to GitHub Pages and, if
there are releasable commits, lets [release-please](https://github.com/googleapis/release-please) bump the
version and `CHANGELOG.md`, merges that change at once, tags it, creates the GitHub release and publishes the
package to npm. There is no release PR to look after.

Repository setup it needs:

- *Settings → Actions → General*: "Allow GitHub Actions to create and approve pull requests".
- *Settings → Pages*: source "GitHub Actions".
- npm: a trusted publisher for this repository and `release.yml`, or an `NPM_TOKEN` secret (an automation
  token; also needed for the very first publish, before the package exists on npm).
- If `main` is protected so that `GITHUB_TOKEN` can't merge, a `RELEASE_TOKEN` secret with a token that can.
