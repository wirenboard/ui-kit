import { type Meta, type StoryObj } from '@storybook/react-vite';
import { Tag } from './tag';

const meta = {
  title: 'Components/Tag',
  component: Tag,
  args: { children: 'online' },
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'success', 'warn', 'danger', 'gray'] } },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      {(['primary', 'success', 'warn', 'danger', 'gray'] as const).map((variant) => (
        <Tag key={variant} variant={variant}>{variant}</Tag>
      ))}
    </div>
  ),
};
