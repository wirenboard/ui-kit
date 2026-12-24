import { createElement } from 'react';
import { addons, useGlobals } from 'storybook/manager-api';
import { ruTitles } from '../src/docs/titles';

// A component, not a string: it follows the language of the toolbar without a re-render of the sidebar.
const LocalizedLabel = ({ id, name }: { id: string; name: string }) => {
  const [{ locale }] = useGlobals();
  return locale === 'ru' ? ruTitles[id] ?? name : name;
};

addons.setConfig({
  sidebar: {
    // No JSX here: Storybook builds this file with the classic transform, which needs React in scope.
    renderLabel: ({ id, name }) => (id in ruTitles ? createElement(LocalizedLabel, { id, name }) : name),
  },
});
