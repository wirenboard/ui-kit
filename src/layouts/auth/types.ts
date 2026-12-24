import { type FormEvent, type ReactNode } from 'react';

export interface AuthLanguageOption {
  code: string;
  label: string;
}

export interface AuthLanguagePickerProps {
  languages: AuthLanguageOption[];
  language?: string;
  onLanguageChange: (_code: string) => void;
}

export interface AuthLayoutProps {
  /** Wrap it in a link to make it lead to the home page. */
  logo?: ReactNode;
  /** The name of the service, above the card. */
  title?: ReactNode;
  /** Accessible name of the title, when the visible one is too short to be clear. */
  titleAriaLabel?: string;
  /** The heading inside the card: "Create an account", "Password reset". */
  heading?: ReactNode;
  /** The content of the card: fields, alerts, links. */
  children?: ReactNode;
  /** The buttons on the right of the bottom bar, the submit button is the last one. */
  actions?: ReactNode;
  /** The buttons on the left of the bottom bar: a way to another page (sign up, sign in). */
  secondaryActions?: ReactNode;
  /** Links under the card, on the left. */
  footer?: ReactNode;
  /** The language picker under the card. Shown for two or more languages with `onLanguageChange`. */
  languages?: AuthLanguageOption[];
  language?: string;
  onLanguageChange?: (_code: string) => void;
  className?: string;
  onSubmit?: (_event: FormEvent<HTMLFormElement>) => void;
}

export interface LoginCredentials {
  login: string;
  password: string;
}

export interface LoginFormProps extends Omit<AuthLayoutProps, 'actions' | 'onSubmit'> {
  onSubmit: (_credentials: LoginCredentials) => void | Promise<void>;
  error?: ReactNode;
  isLoading?: boolean;
  /** Disables the form while another way of signing in (e.g. a passkey) is in progress. */
  isDisabled?: boolean;
  initialLogin?: string;
  loginLabel?: string;
  /** `email` for the services where the login is an email address. */
  loginType?: 'text' | 'email';
  submitLabel?: string;
  /** A path (`/password-reset`) opens through the router link, a full URL in a new tab. */
  forgotPasswordUrl?: string;
  /** Extra buttons next to the submit one: a passkey, etc. */
  extraActions?: ReactNode;
}
