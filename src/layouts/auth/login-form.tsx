import { type FormEvent, useState } from 'react';
import { Alert } from '@/components/alert';
import { Button } from '@/components/button';
import { PasswordField, StringField } from '@/components/form';
import { useLinkComponent, useTranslation } from '@/provider/hooks';
import { AuthLayout } from './auth-layout';
import { type LoginFormProps } from './types';

export const LoginForm = ({
  title,
  children,
  onSubmit,
  error,
  isLoading,
  isDisabled,
  initialLogin = '',
  loginLabel,
  loginType = 'text',
  submitLabel,
  forgotPasswordUrl,
  extraActions,
  ...layoutProps
}: LoginFormProps) => {
  const { t } = useTranslation();
  const Link = useLinkComponent();
  const [login, setLogin] = useState(initialLogin);
  const [password, setPassword] = useState('');

  const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    await onSubmit({ login, password });
  };

  const forgotPasswordText = t('login.buttons.forgot-password');

  return (
    <AuthLayout
      {...layoutProps}
      title={title ?? t('login.title')}
      actions={(
        <>
          {extraActions}
          <Button
            className="authLayout-submit"
            type="submit"
            disabled={isDisabled || isLoading || !login || !password}
            isLoading={isLoading}
            label={submitLabel ?? t('login.buttons.login')}
          />
        </>
      )}
      onSubmit={handleSubmit}
    >
      <StringField
        title={loginLabel ?? t('login.labels.login')}
        name="username"
        type={loginType}
        autoComplete="username"
        value={login}
        required
        autoFocus
        onChange={(val) => setLogin(String(val))}
      />

      <PasswordField
        title={t('login.labels.password')}
        name="password"
        autoComplete="current-password"
        value={password}
        onChange={(val) => setPassword(String(val))}
      />

      {children}

      {!!error && <Alert variant="danger" withIcon={false}>{error}</Alert>}

      {forgotPasswordUrl && (
        forgotPasswordUrl.startsWith('/')
          ? <Link className="authLayout-link" to={forgotPasswordUrl}>{forgotPasswordText}</Link>
          : (
            <a className="authLayout-link" href={forgotPasswordUrl} target="_blank" rel="noreferrer">
              {forgotPasswordText}
            </a>
          )
      )}
    </AuthLayout>
  );
};
