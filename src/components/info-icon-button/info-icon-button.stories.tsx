import { type Meta, type StoryObj } from '@storybook/react-vite';
import { InfoIconButton } from './info-icon-button';
import { InfoIconLink } from './link';

const meta = {
  title: 'Components/InfoIconButton',
  component: InfoIconButton,
  args: { tooltip: 'What does this setting do', 'aria-label': 'Help' },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof InfoIconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AsLink: Story = {
  render: () => <InfoIconLink href="https://wirenboard.com/wiki" target="_blank" tooltip="Open documentation" />,
};
