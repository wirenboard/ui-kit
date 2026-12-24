import { type Meta, type StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/button';
import { Tooltip } from './tooltip';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: { text: 'Restarts the service', children: <Button label="Hover me" variant="secondary" /> },
  argTypes: {
    trigger: { control: 'inline-radio', options: ['hover', 'click'] },
    placement: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
  },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const OnClick: Story = { args: { trigger: 'click', children: <Button label="Click me" variant="secondary" /> } };
