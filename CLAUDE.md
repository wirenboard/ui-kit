# CLAUDE.md

`@wirenboard/ui-kit` — the shared React UI kit of Wiren Board web interfaces (components, icons, fonts,
themes, layouts), published to npm. Most components came from homeui (`wirenboard/homeui`, `frontend/src`);
keep their class names and props compatible unless a change is asked for.

## Commands

```sh
npm run dev            # Storybook, :6006
npm run check:types    # must pass
npm run lint           # must pass (@wirenboard/eslint, base + react)
npm test               # unit tests; must print no warnings
npm run test:storybook # stories in a real browser (@storybook/addon-vitest), also run from the Storybook UI
npm run build          # library build into dist/
```

Run types, lint, `npm test` and `npm run test:storybook` after any change. After a change to the build (`vite.config.ts`,
`scripts/vite-plugin-preserve-css.ts`, `package.json` exports) also run `npm run build` and check `dist/`.

## Rules

- **Tree shaking is a requirement.** No side effects in modules except CSS imports; no barrel that executes
  code; a heavy optional dependency goes to a separate entry point. Every component imports
  its own `styles.css` in the `.tsx`, never in `index.ts`: bundlers skip a barrel together with its CSS.
  The build keeps these imports and writes the CSS next to the module.
- **No app state in the kit**: no MobX stores, no react-router, no react-i18next. Theme, language and the
  router link come from `UiKitProvider` (`src/provider`); components read them with `useTranslation`,
  `useTheme`, `useLinkComponent` from `@/provider/hooks`.
- Built-in strings live in `src/i18n/locales/{en,ru}.ts`; a new key goes into both.
- Types of a component live in its `types.ts`; public types are re-exported from `src/index.ts`.
- Widths in `@media` only through the custom media of `src/common/breakpoints.css`.
- No comments in CSS files.
- A new SVG icon goes into `src/assets/icons/`, then `npm run icons`.
- A new component gets a `*.stories.tsx` and is exported from `src/index.ts`.
- Storybook documentation is in English and Russian, the toolbar language picks one: `docsDescription(en, ru)`
  for descriptions, `useDocsText()` in `src/docs/*.stories.tsx`, `<En>` / `<Ru>` in MDX,
  `src/docs/titles.ts` for the names of sidebar sections and Foundations pages.
- Commit messages follow Conventional Commits — release-please builds versions and the changelog from them.
- TypeScript `strict` is off, like in homeui; match the surrounding style.
