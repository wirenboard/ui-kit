import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Textarea } from './textarea';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  args: { value: '', placeholder: 'Description', ariaLabel: 'Description', onChange: () => {} },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Textarea {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Invalid: Story = { args: { isInvalid: true, value: 'Too long' } };
