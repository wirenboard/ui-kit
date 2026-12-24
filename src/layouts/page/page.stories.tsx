import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Alert } from '@/components/alert';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { docsDescription } from '@/docs/locale';
import { PlusIcon } from '@/icons';
import { PageLayout } from './page';

const meta = {
  title: 'Layouts/PageLayout',
  component: PageLayout,
  args: {
    title: 'Devices',
    hasRights: true,
    children: <Card heading="WB-MR6C 12">Page content</Card>,
    actions: <Button icon={PlusIcon} label="Add device" />,
  },
  parameters: {
    docs: {
      description: {
        component: docsDescription(
          'A page: title with help links and actions, errors, access check, loading states, footer.',
          'Страница: заголовок со ссылками на справку и действиями, ошибки, проверка доступа, состояния '
          + 'загрузки, подвал.',
        ),
      },
    },
  },
} satisfies Meta<typeof PageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithErrors: Story = {
  args: {
    errors: [
      { variant: 'danger', text: 'Failed to load the device list' },
      { variant: 'warn', text: 'Some devices are offline' },
    ],
  },
};

export const WithNotice: Story = {
  args: {
    notice: <Alert variant="danger">The controller is accessible from the Internet without a password</Alert>,
  },
};

export const Loading: Story = { args: { isLoading: true } };

export const LoadingWithProgress: Story = {
  args: { isLoading: true, loadingOptions: { loader: 'progress', progress: 40, label: 'Updating firmware' } },
};

export const LoadingOverlay: Story = { args: { isLoading: true, loadingOptions: { overlay: true } } };

export const AccessDenied: Story = { args: { hasRights: false } };

export const NotFound: Story = { args: { errors: [{ code: 404 }] } };

export const EditableTitle: Story = {
  render: (args) => {
    const [title, setTitle] = useState('Living room');
    const [isEditing, setIsEditing] = useState(false);
    return (
      <PageLayout
        {...args}
        title={title}
        isEditingTitle={isEditing}
        editingTitlePlaceholder="Dashboard name"
        actions={isEditing ? <Button label="Save" onClick={() => setIsEditing(false)} /> : undefined}
        onTitleChange={setTitle}
        onTitleEditEnable={() => setIsEditing(true)}
      />
    );
  },
};

export const WithFooter: Story = {
  args: { footer: <div style={{ padding: 12 }}>Footer</div> },
};
