import { type Meta, type StoryObj } from '@storybook/react-vite';
import { docsDescription } from '@/docs/locale';
import { SkipToContentButton } from './skip-to-content-button';

const meta = {
  title: 'Components/SkipToContentButton',
  component: SkipToContentButton,
  parameters: {
    docs: {
      description: {
        component: docsDescription(
          'Becomes visible on keyboard focus: press Tab inside the preview.',
          'Появляется при фокусе с клавиатуры: нажмите Tab внутри примера.',
        ),
      },
    },
  },
  render: () => (
    <>
      <SkipToContentButton />
      <main><h1 tabIndex={-1}>Main content</h1></main>
    </>
  ),
} satisfies Meta<typeof SkipToContentButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
