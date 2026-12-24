import { type Meta, type StoryObj } from '@storybook/react-vite';
import { docsDescription } from '@/docs/locale';
import { ScrollArea } from './scroll-area';

const meta = {
  title: 'Components/ScrollArea',
  component: ScrollArea,
  parameters: {
    docs: {
      description: {
        component: docsDescription(
          'A scroll container with a thin custom scrollbar and fades over the hidden content. Its height '
          + 'comes from the parent.',
          'Прокручиваемый контейнер с тонкой полосой прокрутки и затемнением у скрытого содержимого. '
          + 'Высоту берёт от родителя.',
        ),
      },
    },
  },
  render: (args) => (
    <div style={{ height: 240, width: 320, border: '1px solid var(--border-color)' }}>
      <ScrollArea {...args}>
        {Array.from({ length: 30 }, (_, i) => (
          <div key={i} style={{ padding: '8px 12px', color: 'var(--text-color)' }}>{`Item ${i + 1}`}</div>
        ))}
      </ScrollArea>
    </div>
  ),
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
