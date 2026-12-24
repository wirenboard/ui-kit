import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useDocsText } from './locale';
import './docs.css';

const Table = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <table className="docs-table">
    <thead>
      <tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
    </thead>
    <tbody>
      {rows.map((row) => (
        <tr key={row[0]}>
          {row.map((cell, i) => <td key={head[i]}>{cell.startsWith('--') ? <code>{cell}</code> : cell}</td>)}
        </tr>
      ))}
    </tbody>
  </table>
);

const VisualStyle = () => {
  const text = useDocsText();

  const colorRoles = [
    ['--primary-color', text(
      'The main action, selection, focus. Green in the light theme, violet in the dark one',
      'Главное действие, выбор, фокус. В светлой теме зелёный, в тёмной фиолетовый',
    )],
    ['--brand-color', text(
      'The Wiren Board green, the same in every theme',
      'Зелёный Wiren Board, одинаковый во всех темах',
    )],
    ['--text-color', text('Text and icons next to it', 'Текст и иконки рядом с ним')],
    ['--gray-color', text(
      'Secondary text: descriptions, units, hints',
      'Второстепенный текст: описания, единицы измерения, подсказки',
    )],
    ['--link-color', text('Links', 'Ссылки')],
    ['--background-color', text('The page', 'Фон страницы')],
    ['--container-background', text(
      'Everything that lies on the page: cards, tables, dialogs',
      'Всё, что лежит на странице: карточки, таблицы, диалоги',
    )],
    ['--border-color', text(
      'Borders, dividers, card headers and bottom bars of forms',
      'Рамки, разделители, шапки карточек и нижние полосы форм',
    )],
    ['--danger-color', text('Errors and destructive actions', 'Ошибки и опасные действия')],
    ['--warn-color', text(
      'Warnings: it works, but needs attention',
      'Предупреждения: работает, но требует внимания',
    )],
  ];

  const heights = [
    [text('Large', 'Большой'), '40px', '38px'],
    [text('Medium, the default', 'Средний, по умолчанию'), '36px', '36px'],
    [text('Small', 'Маленький'), '30px', '28px'],
  ];

  const spacings = [
    ['--content-gap', '16px', text('Between cards and blocks of a page', 'Между карточками и блоками страницы')],
    ['--card-header-padding', '16px', text('Card header', 'Шапка карточки')],
    ['--card-body-padding', '12px 16px', text('Card body', 'Содержимое карточки')],
  ];

  const breakpoints = [
    [text('Mobile', 'Телефон'), text('up to 767px', 'до 767px'), '--max-mobile-width'],
    [text('Tablet', 'Планшет'), '768–1023px', '--min-tablet-width, --max-tablet-width'],
    [text('Laptop', 'Ноутбук'), '1024–1365px', '--min-laptop-width, --max-laptop-width'],
    [text('Desktop', 'Компьютер'), text('from 1366px', 'от 1366px'), '--min-desktop-width'],
  ];

  const contrasts = [
    [text('White text on the primary color', 'Белый текст на основном цвете'), '2.7', '7.2'],
    [text(
      'Primary color on a card: switches, checkboxes',
      'Основной цвет на карточке: переключатели, флажки',
    ), '2.7', '1.8'],
    [text('Link on a card', 'Ссылка на карточке'), '3.3', '3.3'],
    [text('Secondary text on a card', 'Второстепенный текст на карточке'), '3.5', '4.5'],
    [text('Input border on a card', 'Рамка поля на карточке'), '1.5', '2.4'],
  ];

  return (
    <div className="docs-guide">
      <h2 className="docs-heading">{text('Principles', 'Принципы')}</h2>
      <ul className="docs-list">
        <li>
          {text(
            'Colors, radii and shadows come only from the theme variables. A component is the same in every theme.',
            'Цвета, скругления и тени берутся только из переменных темы. Компонент один и тот же во всех темах.',
          )}
        </li>
        <li>
          {text(
            'Color is never the only sign of a state: add an icon or a text to an error, not just red.',
            'Состояние нельзя показывать только цветом: у ошибки, кроме красного, должны быть иконка или текст.',
          )}
        </li>
        <li>
          {text(
            'Keyboard focus is always visible. The kit resets the browser outline, so your own controls need',
            'Фокус с клавиатуры всегда виден. Кит сбрасывает обводку браузера, поэтому своим элементам нужен',
          )}
          {' '}<code>outline: var(--form-element-outline)</code> {text('on', 'на')} <code>:focus-visible</code>.
        </li>
        <li>
          {text(
            'An icon takes the color of the text next to it. No fitting icon in the set — use a button with a text.',
            'Иконка того же цвета, что и текст рядом. Если в наборе нет подходящей, сделайте кнопку с текстом.',
          )}
        </li>
      </ul>

      <h2 className="docs-heading">{text('What color to take', 'Какой цвет брать')}</h2>
      <div className="docs-roles">
        {colorRoles.map(([name, role]) => (
          <div key={name} className="docs-role">
            <span className="docs-roleSwatch" style={{ background: `var(${name})` }} />
            <code>{name}</code>
            <span>{role}</span>
          </div>
        ))}
      </div>

      <h2 className="docs-heading">{text('Height of controls', 'Высота элементов управления')}</h2>
      <p className="docs-hint">
        {text('The medium height is in', 'Средняя высота лежит в')} <code>--form-element-medium-height</code>.
      </p>
      <Table head={[text('Size', 'Размер'), text('Button', 'Кнопка'), text('Input', 'Поле')]} rows={heights} />

      <h2 className="docs-heading">{text('Spacing', 'Отступы')}</h2>
      <Table
        head={[text('Variable', 'Переменная'), text('Value', 'Значение'), text('Where', 'Где')]}
        rows={spacings}
      />

      <h2 className="docs-heading">{text('Corners and shadows', 'Скругления и тени')}</h2>
      <div className="docs-shapes">
        <div className="docs-shape" style={{ borderRadius: 'var(--container-border-radius)' }}>
          <code>--container-border-radius</code>
          <span>{text('8px: cards, tables', '8px: карточки, таблицы')}</span>
        </div>
        <div className="docs-shape" style={{ borderRadius: 'var(--input-border-radius)' }}>
          <code>--input-border-radius</code>
          <span>{text('8px: buttons, inputs', '8px: кнопки, поля')}</span>
        </div>
        <div
          className="docs-shape"
          style={{ borderRadius: 'var(--container-border-radius)', boxShadow: 'var(--container-box-shadow)' }}
        >
          <code>--container-box-shadow</code>
          <span>
            {text(
              'Cards, tables. Barely visible in the dark theme: the background separates a card there',
              'Карточки, таблицы. В тёмной теме почти не видна: там карточку отделяет цвет фона',
            )}
          </span>
        </div>
      </div>

      <h2 className="docs-heading">{text('Screen widths', 'Ширина экрана')}</h2>
      <Table head={[text('Screen', 'Экран'), text('Width', 'Ширина'), 'Custom media']} rows={breakpoints} />

      <h2 className="docs-heading">{text('Structure of a screen', 'Устройство экрана')}</h2>
      <ul className="docs-list">
        <li>
          {text(
            'The dark navigation is on the left; on a phone it turns into a bar at the top.',
            'Слева тёмная навигация, на телефоне она превращается в полосу сверху.',
          )}
        </li>
        <li>
          {text(
            'The page header has the title on the left and the actions on the right.',
            'В шапке страницы слева заголовок, справа действия.',
          )}
        </li>
        <li>
          {text(
            'Content lies in cards. Cards form as many columns as fit by 320px.',
            'Содержимое лежит в карточках. Колонок столько, сколько помещается при ширине не меньше 320px.',
          )}
        </li>
        <li>
          {text(
            'On a narrow screen a wide table scrolls inside itself, the page does not scroll sideways.',
            'На узком экране широкая таблица прокручивается внутри себя, а страница вбок не прокручивается.',
          )}
        </li>
      </ul>

      <h2 className="docs-heading">{text('Logo', 'Логотип')}</h2>
      <ul className="docs-list">
        <li>
          {text(
            'The horizontal logo is the main one; the round sign is for tight places, like the collapsed navigation.',
            'Основной логотип горизонтальный; круглый знак — для тесных мест, например для свёрнутой навигации.',
          )}
        </li>
        <li>
          {text(
            'Only green or the black inversion. The plate and the lettering are never used apart.',
            'Только зелёный или чёрная инверсия. Плашка и надпись по отдельности не используются.',
          )}
        </li>
        <li>
          {text(
            'Do not stretch, rotate or redraw it, do not add gradients, shadows and other effects.',
            'Нельзя растягивать, поворачивать и перерисовывать, добавлять градиенты, тени и другие эффекты.',
          )}
        </li>
        <li>
          {text(
            'On a photo or a motley background put a plain backing under it.',
            'На фотографии или пёстром фоне под логотип кладётся однотонная подложка.',
          )}
        </li>
      </ul>

      <h2 className="docs-heading">{text('Known contrast issues', 'Известные проблемы с контрастом')}</h2>
      <p className="docs-hint">
        {text(
          'WCAG AA asks for 4.5 for text and 3 for borders and icons. These pairs are below it in at least one theme: '
          + 'do not put important information in them alone.',
          'WCAG AA требует 4.5 для текста и 3 для рамок и иконок. Эти пары хотя бы в одной теме не дотягивают: '
          + 'не передавайте важное только ими.',
        )}
      </p>
      <Table head={[text('Pair', 'Пара'), text('Light', 'Светлая'), text('Dark', 'Тёмная')]} rows={contrasts} />
    </div>
  );
};

const meta = {
  title: 'Foundations/Visual style',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;

export const Guide: StoryObj = { render: () => <VisualStyle /> };
