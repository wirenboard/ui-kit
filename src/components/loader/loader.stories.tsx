import { type Meta, type StoryObj } from '@storybook/react-vite';
import { Loader } from './loader';

const meta = {
  title: 'Components/Loader',
  component: Loader,
  argTypes: { size: { control: 'inline-radio', options: ['small', 'default'] } },
} satisfies Meta<typeof Loader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithCaption: Story = { args: { caption: 'Checking connection' } };
