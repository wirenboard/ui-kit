import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Colorpicker } from './colorpicker';

const meta = {
  title: 'Components/Colorpicker',
  component: Colorpicker,
  args: { id: 'color', value: '#5cb300', ariaLabel: 'Color', onChange: () => {} },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Colorpicker {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof Colorpicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
