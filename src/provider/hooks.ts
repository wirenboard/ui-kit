import { useContext } from 'react';
import { UiKitContext } from './context';

export const useUiKit = () => useContext(UiKitContext);

export const useTheme = () => {
  const { theme, resolvedTheme } = useContext(UiKitContext);
  return { theme, resolvedTheme };
};

// Same shape as react-i18next's hook, so components moved from homeui stay unchanged.
export const useTranslation = () => {
  const { t, language } = useContext(UiKitContext);
  return { t, i18n: { language: language.code }, language };
};

export const useLinkComponent = () => useContext(UiKitContext).LinkComponent;
