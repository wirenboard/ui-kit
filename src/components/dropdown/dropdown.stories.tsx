import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Dropdown } from './dropdown';
import { type Option } from './types';

const options: Option<string>[] = [
  { label: 'Wiren Board 8', value: 'wb8' },
  { label: 'Wiren Board 7', value: 'wb7' },
  { label: 'Wiren Board 6', value: 'wb6' },
];

const meta = {
  title: 'Components/Dropdown',
  component: Dropdown,
  args: { options, value: 'wb8', ariaLabel: 'Controller', onChange: () => {} },
  argTypes: { size: { control: 'inline-radio', options: ['default', 'small'] } },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return (
      <div style={{ maxWidth: 320 }}>
        <Dropdown
          {...args}
          value={value}
          onChange={(option) => setValue(Array.isArray(option) ? option.map((item) => item.value) : option?.value)}
        />
      </div>
    );
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Searchable: Story = { args: { isSearchable: true } };
export const Multiselect: Story = { args: { multiselect: true, value: ['wb8', 'wb7'] } };
export const Grouped: Story = {
  args: {
    value: null,
    placeholder: 'Choose a module',
    options: [
      { label: 'Relays', options: [{ label: 'WB-MR6C', value: 'mr6c' }, { label: 'WB-MRWL3', value: 'mrwl3' }] },
      { label: 'Sensors', options: [{ label: 'WB-MSW v4', value: 'msw' }, { label: 'WB-MS', value: 'ms' }] },
    ],
  },
};
export const AsButton: Story = { args: { isButton: true } };
export const Invalid: Story = { args: { isInvalid: true } };
