import { Controls, Description, Primary, Stories, Subtitle, Title, useOf } from '@storybook/addon-docs/blocks';
import { useContext } from 'react';
import { DocsLocaleContext } from '../src/docs/locale';
import { ruTitles } from '../src/docs/titles';

// The default Docs page shows the first story twice: at the top and again in the list of stories.
export const DocsPage = () => {
  const isRu = useContext(DocsLocaleContext) === 'ru';
  const { preparedMeta } = useOf('meta', ['meta']);

  return (
    <>
      <Title>{isRu ? ruTitles[preparedMeta.componentId] : undefined}</Title>
      <Subtitle />
      <Description of="meta" />
      <Primary />
      <Controls />
      <Stories title={isRu ? 'Примеры' : 'Stories'} includePrimary={false} />
    </>
  );
};
