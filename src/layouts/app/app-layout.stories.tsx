import { type Meta, type StoryObj } from '@storybook/react-vite';
import { Card } from '@/components/card';
import { DemoNavigation } from '@/docs/demo-navigation';
import { docsDescription } from '@/docs/locale';
import { PageLayout } from '@/layouts/page';
import { AppLayout } from './app-layout';
import './stories.css';

const Page = () => (
  <PageLayout title="Devices" hasRights>
    <div className="appLayoutStory-grid">
      {Array.from({ length: 8 }, (_, i) => (
        <Card key={i} heading={`Device ${i + 1}`}>Controls</Card>
      ))}
    </div>
  </PageLayout>
);

const meta = {
  title: 'Layouts/AppLayout',
  component: AppLayout,
  args: {
    navigation: <DemoNavigation currentPath="/devices" />,
    children: <Page />,
  },
  argTypes: {
    panelPosition: { control: 'inline-radio', options: ['bottom', 'right'] },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: docsDescription(
          'The application shell: navigation, the scrolling page area and an optional panel (e.g. a '
          + 'console) at the bottom or on the right. Takes the whole viewport height.',
          'Каркас приложения: навигация, прокручиваемая область страницы и необязательная панель '
          + '(например, консоль) снизу или справа. Занимает всю высоту окна.',
        ),
      },
    },
  },
} satisfies Meta<typeof AppLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithPanel: Story = {
  args: { panel: <div className="appLayoutStory-panel">Console panel</div> },
};

export const WithPanelOnTheRight: Story = {
  args: {
    panel: <div className="appLayoutStory-panel appLayoutStory-panelRight">Console panel</div>,
    panelPosition: 'right',
  },
};

export const Fullscreen: Story = { args: { isFullscreen: true, navigation: null } };
