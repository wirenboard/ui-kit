import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import lightTheme from '@/assets/styles/themes/light.css?raw';
import variables from '@/assets/styles/variables.css?raw';
import { useTheme } from '@/provider';
import { useDocsText } from './locale';
import './docs.css';

const tokenNames = (css: string) => [...new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map(([, name]) => name))];

const groups: { title: string; titleRu: string; match: (_name: string) => boolean }[] = [
  {
    title: 'Brand and accents',
    titleRu: 'Бренд и акценты',
    match: (name) => /^--(brand|primary|secondary|success|warn|orange|danger|gray|light-gray|link)-/.test(name),
  },
  {
    title: 'Surfaces and text',
    titleRu: 'Поверхности и текст',
    match: (name) => /^--(background|container|border|text|button-text)/.test(name),
  },
  {
    title: 'Inputs',
    titleRu: 'Поля ввода',
    match: (name) => name.startsWith('--input-') || name.startsWith('--form-element-'),
  },
  { title: 'Cards', titleRu: 'Карточки', match: (name) => name.startsWith('--card-') },
  { title: 'Alerts', titleRu: 'Уведомления', match: (name) => name.startsWith('--alert-') },
  { title: 'Navigation', titleRu: 'Навигация', match: (name) => name.startsWith('--nav-') },
  { title: 'Other', titleRu: 'Остальное', match: () => true },
];

const isColor = (value: string) => /^(#|rgb|hsl|color-mix|linear-gradient|transparent)/i.test(value);

const Tokens = () => {
  const text = useDocsText();
  const { resolvedTheme } = useTheme();
  const [values, setValues] = useState<Record<string, string>>({});
  const names = [...tokenNames(variables), ...tokenNames(lightTheme)];

  useEffect(() => {
    // The theme attribute is applied in an effect of the provider, read the values after it.
    const frame = requestAnimationFrame(() => {
      const style = getComputedStyle(document.documentElement);
      setValues(Object.fromEntries(names.map((name) => [name, style.getPropertyValue(name).trim()])));
    });
    return () => cancelAnimationFrame(frame);
  }, [resolvedTheme]);

  const used = new Set<string>();

  return (
    <div className="docs-tokens">
      <p className="docs-hint">
        {text(
          <>Values of the <b>{resolvedTheme}</b> theme — switch the theme in the toolbar.</>,
          <>Значения для темы <b>{resolvedTheme}</b>, тема переключается на панели сверху.</>,
        )}
        {' '}{text('Use the variables in your own CSS:', 'Используйте переменные в своём CSS:')}
        {' '}<code>color: var(--text-color)</code>.
      </p>
      {groups.map((group) => {
        const groupNames = names.filter((name) => !used.has(name) && group.match(name));
        groupNames.forEach((name) => used.add(name));
        if (!groupNames.length) {
          return null;
        }
        return (
          <section key={group.title}>
            <h2 className="docs-heading">{text(group.title, group.titleRu)}</h2>
            <div className="docs-tokenGrid">
              {groupNames.map((name) => (
                <div key={name} className="docs-token">
                  <div
                    className="docs-swatch"
                    style={isColor(values[name] ?? '') ? { background: `var(${name})` } : undefined}
                  />
                  <code className="docs-tokenName">{name}</code>
                  <span className="docs-tokenValue">{values[name]}</span>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

const meta = {
  title: 'Foundations/Colors and tokens',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;

export const TokenList: StoryObj = { name: 'Tokens', render: () => <Tokens /> };
