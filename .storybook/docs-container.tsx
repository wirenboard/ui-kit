import { DocsContainer, type DocsContainerProps } from '@storybook/addon-docs/blocks';
import { type PropsWithChildren, useEffect, useState } from 'react';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { DocsLocaleContext, toDocsLocale } from '../src/docs/locale';
import '../src/docs/docs.css';

// Gives the Docs pages the language chosen in the toolbar.
export const LocalizedDocsContainer = ({ children, ...props }: PropsWithChildren<DocsContainerProps>) => {
  const { channel } = props.context;
  const [locale, setLocale] = useState(() => {
    const [last] = channel.last(GLOBALS_UPDATED) ?? channel.last(SET_GLOBALS) ?? [];
    return toDocsLocale(last?.globals?.locale);
  });

  useEffect(() => {
    const onUpdate = ({ globals }) => setLocale(toDocsLocale(globals.locale));
    channel.on(GLOBALS_UPDATED, onUpdate);
    return () => channel.off(GLOBALS_UPDATED, onUpdate);
  }, [channel]);

  return (
    <DocsContainer {...props}>
      <DocsLocaleContext.Provider value={locale}>
        <div className={`docs-page docs-page-${locale}`}>{children}</div>
      </DocsLocaleContext.Provider>
    </DocsContainer>
  );
};
