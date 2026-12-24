// @vitest-environment happy-dom
import { fireEvent, render, screen } from '@testing-library/react';
import { AuthLayout } from './auth-layout';

const languages = [{ code: 'en', label: 'English' }, { code: 'ru', label: 'Русский' }];

describe('AuthLayout', () => {
  test('renders the slots, the heading names the form', () => {
    const onSubmit = vi.fn((ev) => ev.preventDefault());
    render(
      <AuthLayout
        logo={<span>Logo</span>}
        title="Cloud"
        heading="Create an account"
        actions={<button type="submit">Sign up</button>}
        secondaryActions={<button type="button">Sign in</button>}
        footer={<a href="/demo">Demo</a>}
        onSubmit={onSubmit}
      >
        <p>Fields</p>
      </AuthLayout>,
    );
    ['Logo', 'Fields', 'Sign in', 'Demo'].forEach((text) => expect(screen.getByText(text)).toBeInTheDocument());
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Cloud');
    fireEvent.submit(screen.getByRole('form', { name: 'Create an account' }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  test('empty slots leave no markup', () => {
    const { container } = render(<AuthLayout>Fields</AuthLayout>);
    ['logo', 'title', 'heading', 'actions', 'footer'].forEach((name) => {
      expect(container.querySelector(`.authLayout-${name}`)).toBeNull();
    });
  });

  test('the language picker is shown only for several languages with a change handler', () => {
    const { rerender } = render(<AuthLayout languages={languages} language="ru" />);
    expect(screen.queryByText('Русский')).toBeNull();

    rerender(<AuthLayout languages={languages.slice(1)} language="ru" onLanguageChange={vi.fn()} />);
    expect(screen.queryByText('Русский')).toBeNull();

    rerender(<AuthLayout languages={languages} language="ru" onLanguageChange={vi.fn()} />);
    expect(screen.getByText('Русский')).toBeInTheDocument();
  });
});
