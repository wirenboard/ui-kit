import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '@/components/button';
import { Confirm } from './confirm';

const meta = {
  title: 'Components/Confirm',
  component: Confirm,
  args: { isOpened: false, heading: 'Delete the device?', variant: 'danger', acceptLabel: 'Delete' },
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'danger'] } },
  render: (args) => {
    const [isOpened, setIsOpened] = useState(args.isOpened);
    return (
      <>
        <Button label="Delete" variant="danger" onClick={() => setIsOpened(true)} />
        <Confirm
          {...args}
          isOpened={isOpened}
          confirmCallback={() => setIsOpened(false)}
          closeCallback={() => setIsOpened(false)}
        >
          The device and its history will be removed.
        </Confirm>
      </>
    );
  },
} satisfies Meta<typeof Confirm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
