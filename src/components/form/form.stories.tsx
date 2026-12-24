import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '@/components/button';
import { docsDescription } from '@/docs/locale';
import { BooleanField, FormButtonGroup, FormFieldGroup, OptionsField, PasswordField, StringField } from '.';

const meta = {
  title: 'Components/Form',
  parameters: {
    docs: {
      description: {
        component: docsDescription(
          'Ready-made fields with a label, description and error.',
          'Готовые поля с подписью, описанием и ошибкой.',
        ),
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fields: Story = {
  render: () => {
    const [name, setName] = useState('Kitchen');
    const [port, setPort] = useState<string | number>(1883);
    const [password, setPassword] = useState('');
    const [isEnabled, setIsEnabled] = useState(true);
    const [mode, setMode] = useState<unknown>('auto');

    return (
      <form style={{ maxWidth: 420 }} onSubmit={(ev) => ev.preventDefault()}>
        <StringField
          title="Name"
          value={name}
          description="Shown on the dashboards"
          onChange={(val) => setName(String(val))}
        />
        <StringField
          title="Port"
          type="number"
          value={port}
          error={Number(port) > 65535 ? 'Must be at most 65535' : undefined}
          onChange={setPort}
        />
        <PasswordField title="Password" value={password} showIndicator onChange={(val) => setPassword(String(val))} />
        <BooleanField title="Enabled" value={isEnabled} onChange={setIsEnabled} />
        <OptionsField
          title="Mode"
          value={mode}
          options={[{ label: 'Auto', value: 'auto' }, { label: 'Manual', value: 'manual' }]}
          onChange={setMode}
        />
        <FormFieldGroup heading="Group of fields">
          <BooleanField title="Checkbox view" view="checkbox" value={isEnabled} onChange={setIsEnabled} />
        </FormFieldGroup>
        <FormButtonGroup>
          <Button type="submit" label="Save" />
          <Button variant="secondary" label="Cancel" />
        </FormButtonGroup>
      </form>
    );
  },
};
