import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '@/components/button';
import { Popup } from './popup';

const meta = {
  title: 'Components/Popup',
  component: Popup,
  args: { isOpen: false, content: null, onOpenChange: () => {} },
  parameters: { layout: 'centered' },
  render: (args) => {
    const [isOpen, setIsOpen] = useState(args.isOpen);
    return (
      <Popup
        {...args}
        isOpen={isOpen}
        content={<div style={{ padding: 12 }}>Any content: links, forms, menus</div>}
        onOpenChange={setIsOpen}
      >
        <Button label="Open popup" variant="secondary" />
      </Popup>
    );
  },
} satisfies Meta<typeof Popup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
