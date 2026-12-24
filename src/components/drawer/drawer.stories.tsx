import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '@/components/button';
import { Drawer } from './drawer';

const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  args: { isOpened: false, heading: 'Device settings', width: 480 },
  render: (args) => {
    const [isOpened, setIsOpened] = useState(args.isOpened);
    return (
      <>
        <Button label="Open drawer" onClick={() => setIsOpened(true)} />
        <Drawer
          {...args}
          isOpened={isOpened}
          footerActions={<Button label="Save" onClick={() => setIsOpened(false)} />}
          onClose={() => setIsOpened(false)}
        >
          Drawer content
        </Drawer>
      </>
    );
  },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithUnsavedChanges: Story = { args: { isDirty: true } };
