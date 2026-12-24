import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '@/components/button';
import { Dialog } from './dialog';

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  args: { isOpened: false, heading: 'Dialog heading', width: 480 },
  render: (args) => {
    const [isOpened, setIsOpened] = useState(args.isOpened);
    return (
      <>
        <Button label="Open dialog" onClick={() => setIsOpened(true)} />
        <Dialog {...args} isOpened={isOpened} onClose={() => setIsOpened(false)}>
          Dialog content. Closes by Escape, by the close button or by a click on the overlay.
        </Dialog>
      </>
    );
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
