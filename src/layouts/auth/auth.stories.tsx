import { type Meta, type StoryObj } from '@storybook/react-vite';
import { type FormEvent, type PropsWithChildren, useEffect, useState } from 'react';
import { useGlobals } from 'storybook/preview-api';
import { WirenBoardLogo } from '@/brand';
import { Alert } from '@/components/alert';
import { Button } from '@/components/button';
import { PasswordField, StringField } from '@/components/form';
import { Tooltip } from '@/components/tooltip';
import { docsDescription } from '@/docs/locale';
import { defaultLanguages } from '@/i18n/languages';
import { KeyIcon } from '@/icons';
import { AuthLayout } from './auth-layout';
import { LoginForm } from './login-form';

const useLanguageProps = () => {
  const [{ locale }, updateGlobals] = useGlobals();
  return {
    languages: defaultLanguages,
    language: locale,
    onLanguageChange: (code: string) => updateGlobals({ locale: code }),
  };
};

// On the Docs page the forms must not take the focus on load: the page would scroll to them.
const DocsFrame = ({ children }: PropsWithChildren) => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);
  // React 18 drops a boolean `inert`, so it is passed as a string.
  const inert = isMounted ? {} : { inert: '' } as object;
  return <div style={{ height: 620 }} {...inert}>{children}</div>;
};

const meta = {
  title: 'Layouts/Auth',
  component: AuthLayout,
  subcomponents: { LoginForm },
  args: {
    logo: <WirenBoardLogo />,
    title: 'Wiren Board Cloud',
    onSubmit: (ev: FormEvent) => ev.preventDefault(),
  },
  argTypes: {
    logo: { control: false },
    children: { control: false },
    actions: { control: false },
    secondaryActions: { control: false },
    footer: { control: false },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: docsDescription(
          '`AuthLayout` is the frame of the pages outside the application: sign in, sign up, password '
          + 'reset, two-factor code. All its content comes through slots; build the fields from the form '
          + 'components. `LoginForm` is a ready sign-in page on top of it. The layout stretches to the '
          + 'height of the parent: give the parent `height: 100dvh`.',
          '`AuthLayout` — каркас страниц вне приложения: вход, регистрация, сброс пароля, код '
          + 'двухфакторной аутентификации. Всё содержимое передаётся через слоты, поля собираются из '
          + 'компонентов форм. `LoginForm` — готовая страница входа на его основе. Макет растягивается на '
          + 'высоту родителя: задайте родителю `height: 100dvh`.',
        ),
      },
    },
  },
  decorators: [(story, { viewMode }) => (
    viewMode === 'docs' ? <DocsFrame>{story()}</DocsFrame> : <div style={{ height: '100dvh' }}>{story()}</div>
  )],
} satisfies Meta<typeof AuthLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SignIn: Story = {
  render: ({ logo, title }) => {
    const languageProps = useLanguageProps();
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    return (
      <LoginForm
        {...languageProps}
        logo={logo}
        title={title}
        loginLabel="Email"
        loginType="email"
        forgotPasswordUrl="/password-reset"
        error={error}
        isLoading={isLoading}
        secondaryActions={<Button type="button" variant="secondary" label="Sign up" />}
        footer={<a href="#demo">Demo account</a>}
        onSubmit={({ password }) => {
          setIsLoading(true);
          setError(null);
          setTimeout(() => {
            setIsLoading(false);
            setError(password === 'admin' ? null : 'Incorrect credentials (try "admin")');
          }, 600);
        }}
      />
    );
  },
};

export const SignUp: Story = {
  render: (args) => {
    const languageProps = useLanguageProps();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
      <AuthLayout
        {...args}
        {...languageProps}
        heading="Create an account"
        secondaryActions={<Button type="button" variant="secondary" label="Sign in" />}
        actions={<Button type="submit" label="Sign up" disabled={!email || !password} />}
      >
        <Alert variant="info" size="small">
          Your organization is created together with the account. To join an existing one,
          ask its administrator to invite you.
        </Alert>
        <StringField
          title="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          required
          onChange={(val) => setEmail(String(val))}
        />
        <PasswordField
          title="Password"
          name="password"
          autoComplete="new-password"
          value={password}
          showIndicator
          onChange={(val) => setPassword(String(val))}
        />
      </AuthLayout>
    );
  },
};

export const PasswordReset: Story = {
  render: (args) => {
    const languageProps = useLanguageProps();
    const [email, setEmail] = useState('');

    return (
      <AuthLayout
        {...args}
        {...languageProps}
        heading="Password reset"
        actions={<Button type="submit" label="Send" disabled={!email} />}
      >
        <StringField
          title="Account email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          required
          onChange={(val) => setEmail(String(val))}
        />
      </AuthLayout>
    );
  },
};

export const ControllerSignIn: Story = {
  args: { title: 'Controller interface' },
  render: ({ logo, title }) => {
    const languageProps = useLanguageProps();

    return (
      <LoginForm
        {...languageProps}
        logo={logo}
        title={title}
        error="Incorrect credentials"
        forgotPasswordUrl="https://wirenboard.com/wiki"
        extraActions={(
          <Tooltip text="Sign in with passkey">
            <Button type="button" variant="secondary" aria-label="Sign in with passkey" icon={KeyIcon} />
          </Tooltip>
        )}
        footer={<a href="https://wirenboard.com/wiki" target="_blank" rel="noreferrer">Documentation</a>}
        onSubmit={() => {}}
      />
    );
  },
};
