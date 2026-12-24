import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Range } from './range';

const meta = {
  title: 'Components/Range',
  component: Range,
  args: { id: 'brightness', value: 40, min: 0, max: 100, step: 1, units: '%', isDisabled: false, onChange: () => {} },
  argTypes: { labelPosition: { control: 'inline-radio', options: ['bottom', 'right', 'none'] } },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return (
      <div style={{ maxWidth: 320 }}>
        <Range {...args} value={value} onChange={setValue} />
      </div>
    );
  },
} satisfies Meta<typeof Range>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const LabelOnTheRight: Story = { args: { labelPosition: 'right' } };
