import { type Meta, type StoryObj } from '@storybook/react-vite';
import { Alert } from './alert';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  args: { children: 'The settings were saved', variant: 'info' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['info', 'success', 'warn', 'danger', 'gray'] },
    size: { control: 'inline-radio', options: ['default', 'small'] },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {(['info', 'success', 'warn', 'danger', 'gray'] as const).map((variant) => (
        <Alert key={variant} {...args} variant={variant}>{`${variant}: a message for the user`}</Alert>
      ))}
    </div>
  ),
};

export const Closable: Story = {
  args: { onClose: () => {}, variant: 'warn', children: 'This alert can be closed' },
};
