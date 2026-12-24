import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { WirenBoardLogo, WirenBoardLogoRound } from '@/brand';
import { Icon, IconSize } from '@/components/icon';
import { SearchBar } from '@/components/search-bar';
import * as icons from '@/icons';
import { type IconComponent } from '@/icons/types';
import { useDocsText } from './locale';
import './docs.css';

const iconEntries = Object.entries(icons).filter(([name]) => name.endsWith('Icon')) as [string, IconComponent][];

const Gallery = () => {
  const text = useDocsText();
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const visible = iconEntries.filter(([name]) => name.toLowerCase().includes(query.toLowerCase()));

  const copy = async (name: string) => {
    await navigator.clipboard?.writeText(`import { ${name} } from '@wirenboard/ui-kit/icons';`);
    setCopied(name);
  };

  return (
    <div>
      <p className="docs-hint">
        {text(
          <>{iconEntries.length} icons. They take <code>currentColor</code>; render them through</>,
          <>Всего иконок: {iconEntries.length}. Их цвет — <code>currentColor</code>; выводите их через</>,
        )}
        {' '}<code>{'<Icon icon={PlusIcon} size={IconSize.Small} />'}</code>
        {text(' to get a size of the scale', ', чтобы получить размер из шкалы')}
        {' '}(XSmall 12, Small 14, Medium 18, Large 24).{' '}
        {text('Click an icon to copy its import.', 'Нажмите на иконку, чтобы скопировать её импорт.')}
      </p>
      <div style={{ maxWidth: 320, marginBottom: 16 }}>
        <SearchBar
          value={query}
          placeholder={text('Search icons', 'Поиск иконок')}
          ariaLabel={text('Search icons', 'Поиск иконок')}
          onChange={setQuery}
        />
      </div>
      <div className="docs-iconGrid">
        {visible.map(([name, icon]) => (
          <button key={name} type="button" className="docs-icon" title={name} onClick={() => copy(name)}>
            <Icon icon={icon} size={IconSize.Large} />
            <span className="docs-iconName">{copied === name ? text('Copied!', 'Скопировано') : name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const LogoList = () => {
  const text = useDocsText();

  return (
    <div className="docs-logos">
      <div className="docs-logo docs-logoDark"><WirenBoardLogo /></div>
      <div className="docs-logo docs-logoDark"><WirenBoardLogoRound /></div>
      <p className="docs-hint">
        <code>{'import { WirenBoardLogo, WirenBoardLogoRound } from \'@wirenboard/ui-kit\';'}</code>
        {' '}{text('or as files:', 'или файлами:')} <code>@wirenboard/ui-kit/images/logo.svg</code>
      </p>
    </div>
  );
};

const meta = {
  title: 'Foundations/Icons',
} satisfies Meta;

export default meta;

export const Icons: StoryObj = { render: () => <Gallery /> };

export const Logos: StoryObj = { render: () => <LogoList /> };
