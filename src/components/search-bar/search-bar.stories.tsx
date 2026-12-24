import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { SearchBar } from './search-bar';

const meta = {
  title: 'Components/SearchBar',
  component: SearchBar,
  args: { value: '', placeholder: 'Search', ariaLabel: 'Search', onChange: () => {} },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <SearchBar {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
