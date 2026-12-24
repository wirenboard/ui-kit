import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { RadioGroup } from './radio-group';

const meta = {
  title: 'Components/Radio',
  component: RadioGroup,
  args: {
    value: 'dhcp',
    name: 'mode',
    options: [
      { id: 'dhcp', value: 'dhcp', label: 'DHCP', description: 'Get the address automatically' },
      { id: 'static', value: 'static', label: 'Static', description: 'Set the address by hand' },
      { id: 'off', value: 'off', label: 'Disabled', isDisabled: true },
    ],
    onChange: () => {},
  },
  argTypes: { layout: { control: 'inline-radio', options: ['vertical', 'horizontal'] } },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <RadioGroup {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Horizontal: Story = { args: { layout: 'horizontal' } };
