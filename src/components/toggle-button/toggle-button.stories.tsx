import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ToggleButton } from './toggle-button';

const meta = {
  title: 'Components/ToggleButton',
  component: ToggleButton,
  args: { label: 'Auto refresh', enabled: false },
  render: (args) => {
    const [enabled, setEnabled] = useState(args.enabled);
    return <ToggleButton {...args} enabled={enabled} onClick={() => setEnabled(!enabled)} />;
  },
} satisfies Meta<typeof ToggleButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
