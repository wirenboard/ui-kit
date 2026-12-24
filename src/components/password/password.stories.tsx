import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Password } from './password';

const meta = {
  title: 'Components/Password',
  component: Password,
  args: { value: '', ariaLabel: 'Password', onChange: () => {} },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Password {...args} value={value} onChange={(val) => setValue(String(val))} />;
  },
} satisfies Meta<typeof Password>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithStrengthIndicator: Story = { args: { showIndicator: true, value: 'correct horse' } };
