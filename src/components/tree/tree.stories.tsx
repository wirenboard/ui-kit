import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Tree } from './tree';
import { type TreeItem } from './types';

const data: TreeItem[] = [
  {
    id: 'rules',
    label: 'rules',
    children: [
      { id: 'rules/light.js', label: 'light.js' },
      { id: 'rules/climate.js', label: 'climate.js' },
    ],
  },
  { id: 'modules', label: 'modules', children: [{ id: 'modules/utils.js', label: 'utils.js' }] },
];

const meta = {
  title: 'Components/Tree',
  component: Tree,
  args: { data },
  argTypes: { size: { control: 'inline-radio', options: ['default', 'small'] } },
} satisfies Meta<typeof Tree>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Navigable: Story = {
  render: (args) => {
    const [activeId, setActiveId] = useState('rules/light.js');
    return <Tree {...args} activeId={activeId} onItemClick={(item) => setActiveId(item.id)} />;
  },
};

export const Selectable: Story = {
  render: (args) => {
    const [selectedIds, setSelectedIds] = useState(new Set<string>(['rules/light.js']));
    return <Tree {...args} selectedIds={selectedIds} selectable onSelectionChange={setSelectedIds} />;
  },
};
