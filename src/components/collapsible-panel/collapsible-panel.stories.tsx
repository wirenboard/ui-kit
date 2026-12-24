import { type Meta, type StoryObj } from '@storybook/react-vite';
import { CollapsiblePanel } from './collapsible-panel';

const meta = {
  title: 'Components/CollapsiblePanel',
  component: CollapsiblePanel,
  args: { title: 'Advanced settings', isCollapsed: false, children: 'Panel content' },
} satisfies Meta<typeof CollapsiblePanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Collapsed: Story = { args: { isCollapsed: true } };
