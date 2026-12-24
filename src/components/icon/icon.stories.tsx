import { type Meta, type StoryObj } from '@storybook/react-vite';
import { docsDescription } from '@/docs/locale';
import { PlusIcon, SettingsIcon, TrashIcon } from '@/icons';
import { Icon } from './icon';
import { IconSize } from './types';

const meta = {
  title: 'Components/Icon',
  component: Icon,
  args: { icon: SettingsIcon, size: IconSize.Medium },
  argTypes: {
    icon: { control: false },
    size: { control: 'inline-radio', options: Object.values(IconSize).filter((value) => typeof value === 'number') },
  },
  parameters: {
    docs: {
      description: {
        component: docsDescription(
          'Renders an icon of the set at a size of the scale. Decorative by default (`aria-hidden`); with '
          + '`label` it becomes an image with that accessible name.',
          'Выводит иконку из набора в размере из шкалы. По умолчанию она декоративная (`aria-hidden`), а с '
          + '`label` становится изображением с этим доступным именем.',
        ),
      },
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'end' }}>
      {[IconSize.XSmall, IconSize.Small, IconSize.Medium, IconSize.Large].map((size) => (
        <div key={size} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <Icon icon={PlusIcon} size={size} />
          <code>{size}</code>
        </div>
      ))}
    </div>
  ),
};

export const Colored: Story = {
  render: () => (
    <span style={{ color: 'var(--danger-color)' }}>
      <Icon icon={TrashIcon} size={IconSize.Large} label="Delete" />
    </span>
  ),
};
