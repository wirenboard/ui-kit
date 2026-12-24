import { type Meta, type StoryObj } from '@storybook/react-vite';
import { docsDescription } from '@/docs/locale';
import { TabContent, Tabs } from './tabs';
import { useTabs } from './use-tabs';
import './stories.css';

const items = [
  { id: 'general', label: 'General' },
  { id: 'network', label: 'Network' },
  { id: 'security', label: 'Security' },
  { id: 'updates', label: 'Updates' },
];

const manyItems = Array.from({ length: 14 }, (_, i) => ({ id: `port-${i + 1}`, label: `Serial port ${i + 1}` }));

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: { items, activeTab: 'general', onTabChange: () => {} },
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    activeTab: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component: docsDescription(
          'Without `orientation` the tabs are vertical. `useTabs` keeps the active tab; `TabContent` shows '
          + 'the panel of the active one.',
          'Без `orientation` вкладки вертикальные. `useTabs` хранит активную вкладку, `TabContent` '
          + 'показывает её содержимое.',
        ),
      },
    },
  },
  render: (args) => {
    const { activeTab, onTabChange } = useTabs({ items: args.items, defaultTab: args.activeTab });
    const isVertical = args.orientation !== 'horizontal';
    return (
      <div className={isVertical ? 'tabsStory-vertical' : 'tabsStory-horizontal'}>
        <Tabs {...args} activeTab={activeTab} onTabChange={onTabChange} />
        <div className="tabsStory-content">
          {args.items.map((item) => (
            <TabContent key={item.id} tabId={item.id} activeTab={activeTab}>
              {`${item.label} tab content`}
            </TabContent>
          ))}
        </div>
      </div>
    );
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = { args: { orientation: 'horizontal' } };

// The list scrolls sideways, the edges fade where tabs are hidden, the active tab is scrolled into view.
export const HorizontalOverflow: Story = {
  args: { orientation: 'horizontal', items: manyItems, activeTab: 'port-9' },
  decorators: [(story) => <div style={{ maxWidth: 520 }}>{story()}</div>],
};

export const Vertical: Story = { args: { orientation: 'vertical' } };

export const VerticalWithoutEllipsis: Story = {
  args: {
    orientation: 'vertical',
    isEllipsis: false,
    items: [...items, { id: 'long', label: 'A long tab label that wraps onto the next line' }],
  },
};
