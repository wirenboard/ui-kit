import classNames from 'classnames';
import { useId } from 'react';
import { LanguagePicker } from './components/language-picker';
import { type AuthLayoutProps } from './types';
import './styles.css';

export const AuthLayout = ({
  logo,
  title,
  titleAriaLabel,
  heading,
  children,
  actions,
  secondaryActions,
  footer,
  languages = [],
  language,
  onLanguageChange,
  className,
  onSubmit,
}: AuthLayoutProps) => {
  const headingId = useId();
  const hasLanguagePicker = languages.length > 1 && !!onLanguageChange;

  return (
    <section className={classNames('authLayout', className)}>
      {logo && <div className="authLayout-logo">{logo}</div>}

      {title && (
        <h1 className="authLayout-title" aria-label={titleAriaLabel} tabIndex={-1}>
          {title}
        </h1>
      )}

      <form className="authLayout-card" aria-labelledby={heading ? headingId : undefined} onSubmit={onSubmit}>
        <div className="authLayout-content">
          {heading && <h2 id={headingId} className="authLayout-heading">{heading}</h2>}
          {children}
        </div>
        {(actions || secondaryActions) && (
          <div className="authLayout-actions">
            {secondaryActions && <div className="authLayout-actionsGroup">{secondaryActions}</div>}
            {actions && <div className="authLayout-actionsGroup authLayout-actionsMain">{actions}</div>}
          </div>
        )}
      </form>

      {(footer || hasLanguagePicker) && (
        <div className="authLayout-footer">
          {footer && <div className="authLayout-footerContent">{footer}</div>}
          {hasLanguagePicker && (
            <LanguagePicker languages={languages} language={language} onLanguageChange={onLanguageChange} />
          )}
        </div>
      )}
    </section>
  );
};
