import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useDocsText } from './locale';
import './docs.css';

const sizes = ['--font-size-small', '--font-size-medium', '--font-size-large'];

const Typography = () => {
  const text = useDocsText();

  return (
    <div className="docs-typography">
      <p className="docs-hint">
        {text(
          <>
            Roboto (regular, bold, italic) ships with the kit and is connected by <code>UiKitProvider</code>.
            The stack is in <code>--font</code>.
          </>,
          <>
            Roboto (обычный, жирный, курсив) входит в кит, его подключает <code>UiKitProvider</code>.
            Полный список шрифтов — в <code>--font</code>.
          </>,
        )}
      </p>
      <h2 className="docs-heading">{text('Sizes', 'Размеры')}</h2>
      {sizes.map((size) => (
        <div key={size} className="docs-typeRow" style={{ fontSize: `var(${size})` }}>
          <code>{size}</code>
          <span>Wiren Board — контроллеры для автоматизации</span>
        </div>
      ))}
      <h2 className="docs-heading">{text('Styles', 'Начертания')}</h2>
      <div className="docs-typeRow"><code>400</code><span>{text('Regular', 'Обычный')} — 0123456789</span></div>
      <div className="docs-typeRow"><code>700</code><b>{text('Bold', 'Жирный')} — 0123456789</b></div>
      <div className="docs-typeRow"><code>italic</code><i>{text('Italic', 'Курсив')} — 0123456789</i></div>
      <h2 className="docs-heading">{text('Page title', 'Заголовок страницы')}</h2>
      <h1 className="page-title">{text('Devices', 'Устройства')}</h1>
    </div>
  );
};

const meta = {
  title: 'Foundations/Typography',
} satisfies Meta;

export default meta;

export const Font: StoryObj = { render: () => <Typography /> };
