import { type Meta, type StoryObj } from '@storybook/react-vite';
import { docsDescription } from '@/docs/locale';
import { PlusIcon, TrashIcon } from '@/icons';
import { Button } from './button';
import { ButtonLink } from './link';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { label: 'Button' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'danger', 'warn', 'unaccented'] },
    size: { control: 'inline-radio', options: ['small', 'default', 'large'] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {[false, true].map((isOutlined) => (
        <div key={String(isOutlined)} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {(['primary', 'secondary', 'danger', 'warn', 'unaccented'] as const).map((variant) => (
            <Button key={variant} {...args} variant={variant} label={variant} isOutlined={isOutlined} />
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button {...args} size="small" label="Small" />
      <Button {...args} size="default" label="Default" />
      <Button {...args} size="large" label="Large" />
    </div>
  ),
};

export const WithIcon: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button {...args} icon={PlusIcon} label="Add" />
      <Button {...args} icon={TrashIcon} label={undefined} variant="danger" aria-label="Delete" />
    </div>
  ),
};

export const States: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button {...args} label="Loading" isLoading />
      <Button {...args} label="Disabled" disabled />
    </div>
  ),
};

export const AsLink: Story = {
  name: 'ButtonLink',
  parameters: {
    docs: {
      description: {
        story: docsDescription(
          'Rendered by the `linkComponent` of `UiKitProvider` (react-router `Link` in an app), `<a href>` '
          + 'by default.',
          'Рендерится через `linkComponent` из `UiKitProvider` (в приложении это `Link` из react-router), '
          + 'по умолчанию — `<a href>`.',
        ),
      },
    },
  },
  render: () => <ButtonLink to="#" label="Router link" variant="secondary" />,
};
