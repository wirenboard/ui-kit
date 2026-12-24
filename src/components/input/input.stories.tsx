import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Input } from './input';

const meta = {
  title: 'Components/Input',
  component: Input,
  args: { value: '', placeholder: 'Device name', ariaLabel: 'Device name', onChange: () => {} },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'default', 'large'] },
    type: { control: 'select', options: ['text', 'number', 'password', 'date', 'time', 'search'] },
  },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Input {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const NumberType: Story = { name: 'Number', args: { type: 'number', value: 42, min: 0, max: 100 } };
export const Invalid: Story = { args: { value: 'wrong value', isInvalid: true } };
export const Disabled: Story = { args: { value: 'read only', isDisabled: true } };
export const FullWidth: Story = { args: { isFullWidth: true } };
