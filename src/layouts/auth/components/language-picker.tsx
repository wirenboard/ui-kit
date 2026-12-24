import { useId } from 'react';
import LocaleIcon from '@/assets/icons/locale.svg';
import { Dropdown, type Option } from '@/components/dropdown';
import { Icon, IconSize } from '@/components/icon';
import { useTranslation } from '@/provider/hooks';
import { type AuthLanguagePickerProps } from '../types';

export const LanguagePicker = ({ languages, language, onLanguageChange }: AuthLanguagePickerProps) => {
  const { t } = useTranslation();
  const id = useId();

  return (
    <label htmlFor={id} className="authLayout-languageWrapper">
      <Icon icon={LocaleIcon} size={IconSize.Small} className="authLayout-languageIcon" />
      <Dropdown
        id={id}
        ariaLabel={t('auth.buttons.choose-language')}
        className="authLayout-language"
        options={languages.map(({ code, label }) => ({ label, value: code }))}
        value={language}
        onChange={(option: Option<string>) => onLanguageChange(option.value)}
      />
    </label>
  );
};
