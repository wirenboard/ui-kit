import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { DateTimePicker } from './datetime-picker';

const meta = {
  title: 'Components/DateTimePicker',
  component: DateTimePicker,
  args: { value: new Date(2026, 11, 23, 12, 30), ariaLabel: 'Start time', onChange: () => {} },
  render: (args) => {
    const [value, setValue] = useState<Date | null>(args.value);
    return <DateTimePicker {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof DateTimePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithSeconds: Story = { args: { withSeconds: true } };
export const Empty: Story = { args: { value: null, placeholder: 'Not set' } };
