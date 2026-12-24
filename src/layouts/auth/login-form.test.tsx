// @vitest-environment happy-dom
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { LoginForm } from './login-form';

describe('LoginForm', () => {
  test('submit stays disabled until both login and password are entered, then sends them', async () => {
    const onSubmit = vi.fn();
    render(<LoginForm onSubmit={onSubmit} />);
    const submit = screen.getByText('login.buttons.login').closest('button');
    expect(submit).toBeDisabled();

    fireEvent.change(screen.getByLabelText('login.labels.login'), { target: { value: 'admin' } });
    fireEvent.change(screen.getByLabelText('login.labels.password'), { target: { value: 'secret' } });
    expect(submit).not.toBeDisabled();

    fireEvent.submit(submit.closest('form'));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ login: 'admin', password: 'secret' }));
  });

  test('shows the error, extra fields and the layout slots', () => {
    render(
      <LoginForm
        error="Wrong password"
        extraActions={<button type="button">Passkey</button>}
        secondaryActions={<button type="button">Sign up</button>}
        footer={<a href="/demo">Demo</a>}
        onSubmit={vi.fn()}
      >
        <p>Captcha</p>
      </LoginForm>,
    );
    ['Wrong password', 'Passkey', 'Sign up', 'Demo', 'Captcha'].forEach((text) => {
      expect(screen.getByText(text)).toBeInTheDocument();
    });
  });

  test('the login field can be an email', () => {
    render(<LoginForm loginLabel="Email" loginType="email" onSubmit={vi.fn()} />);
    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email');
  });

  test('forgot password: a path stays in the app, a full URL opens a new tab', () => {
    const { rerender } = render(<LoginForm forgotPasswordUrl="/password-reset" onSubmit={vi.fn()} />);
    const link = () => screen.getByText('login.buttons.forgot-password');
    expect(link()).toHaveAttribute('href', '/password-reset');
    expect(link()).not.toHaveAttribute('target');

    rerender(<LoginForm forgotPasswordUrl="https://example.com/reset" onSubmit={vi.fn()} />);
    expect(link()).toHaveAttribute('href', 'https://example.com/reset');
    expect(link()).toHaveAttribute('target', '_blank');
  });
});
