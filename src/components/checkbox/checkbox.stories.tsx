import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Checkbox } from './checkbox';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: { title: 'Remember me', checked: false, onChange: () => {} },
  argTypes: { variant: { control: 'inline-radio', options: ['default', 'button'] } },
  render: (args) => {
    const [checked, setChecked] = useState(args.checked);
    return <Checkbox {...args} checked={checked} onChange={setChecked} />;
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Indeterminate: Story = { args: { indeterminate: true } };
export const AsButton: Story = { args: { variant: 'button', title: 'Toggle' } };
export const Disabled: Story = { args: { isDisabled: true, checked: true } };
