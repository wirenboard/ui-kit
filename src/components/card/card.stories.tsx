import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { EditIcon, TrashIcon } from '@/icons';
import { Card } from './card';

const meta = {
  title: 'Components/Card',
  component: Card,
  args: {
    heading: 'Card heading',
    children: 'Card content',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary'] },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithActions: Story = {
  args: {
    actions: [
      { title: 'Edit', icon: EditIcon, action: () => {} },
      { title: 'Delete', icon: TrashIcon, action: () => {} },
    ],
  },
};

export const Collapsible: Story = {
  render: (args) => {
    const [isBodyVisible, setIsBodyVisible] = useState(true);
    return (
      <Card {...args} isBodyVisible={isBodyVisible} toggleBody={() => setIsBodyVisible(!isBodyVisible)} />
    );
  },
};
