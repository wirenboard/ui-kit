import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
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

export const FocusLock: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas }) => {
    const openButton = canvas.getByRole('button', { name: 'Open drawer' });
    await userEvent.click(openButton);
    const drawer = await screen.findByRole('dialog');
    await waitFor(() => expect(drawer).toHaveFocus());

    const [closeButton, saveButton] = [...drawer.querySelectorAll('button')];
    await userEvent.tab();
    await expect(closeButton).toHaveFocus();
    await userEvent.tab();
    await expect(saveButton).toHaveFocus();
    await userEvent.tab();
    await waitFor(() => expect(closeButton).toHaveFocus());
    await userEvent.tab({ shift: true });
    await waitFor(() => expect(saveButton).toHaveFocus());

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(openButton).toHaveFocus());
  },
};

export const FocusReturnAfterConfirm: Story = {
  tags: ['!dev', '!autodocs'],
  args: { isDirty: true },
  play: async ({ canvas }) => {
    const openButton = canvas.getByRole('button', { name: 'Open drawer' });
    await userEvent.click(openButton);
    const drawer = await screen.findByRole('dialog');
    await waitFor(() => expect(drawer).toHaveFocus());

    await userEvent.click(drawer.querySelector('.drawer-close'));
    const confirm = await waitFor(() => {
      const element = document.querySelector('.dialog');
      expect(element).toContainElement(document.activeElement as HTMLElement);
      return element;
    });
    await userEvent.click(confirm.querySelector('button[type="submit"]'));
    await waitFor(() => expect(openButton).toHaveFocus());
  },
};
