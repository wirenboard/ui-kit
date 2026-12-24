import { type Meta, type StoryObj } from '@storybook/react-vite';
import { DemoNavigation } from '@/docs/demo-navigation';
import { docsDescription } from '@/docs/locale';
import { Navigation } from './navigation';

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  args: { items: undefined, status: 'connected' },
  argTypes: {
    status: { control: 'inline-radio', options: ['connected', 'disconnected', 'reconnecting'] },
    items: { control: false },
    actions: { control: false },
    logo: { control: false },
    logoCompact: { control: false },
    currentPath: { control: false },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: docsDescription(
          'The main menu: on the left from 1024px, a top bar with a slide-out list on tablets and phones. '
          + 'Put it into `navigation` of `AppLayout`. The component only shows what it gets: rights, '
          + 'translation, the current path and saving of the compact mode are up to the application.',
          'Главное меню: от 1024px стоит слева, на планшете и телефоне это верхняя полоса с выдвижным '
          + 'списком. Передаётся в `navigation` у `AppLayout`. Компонент только показывает то, что ему '
          + 'дали: права, перевод, текущий путь и сохранение свёрнутости — на стороне приложения.',
        ),
      },
    },
  },
  decorators: [(story) => <div style={{ height: 560 }}>{story()}</div>],
  render: ({ items: _items, ...args }) => <DemoNavigation {...args} />,
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Compact: Story = { args: { defaultCompact: true } };

export const WithDescription: Story = {
  args: { description: 'Boiler room, Lenina 1', status: 'reconnecting' },
};
