import { type Meta, type StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Tag } from '@/components/tag';
import { Table, TableCell, TableRow } from './table';

const devices = [
  { name: 'WB-MR6C', address: 12, status: 'online' },
  { name: 'WB-MSW v4', address: 34, status: 'online' },
  { name: 'WB-MAP3E', address: 56, status: 'offline' },
];

const meta = {
  title: 'Components/Table',
  component: Table,
  render: (args) => {
    const [direction, setDirection] = useState<'asc' | 'desc'>('asc');
    const rows = [...devices].sort((a, b) => (direction === 'asc' ? 1 : -1) * a.name.localeCompare(b.name));
    return (
      <Table {...args}>
        <TableRow isHeading>
          <TableCell
            sort={{
              label: 'Name',
              isActive: true,
              direction,
              onSort: () => setDirection(direction === 'asc' ? 'desc' : 'asc'),
            }}
          >
            Name
          </TableCell>
          <TableCell align="right">Address</TableCell>
          <TableCell>Status</TableCell>
        </TableRow>
        {rows.map((device) => (
          <TableRow key={device.name}>
            <TableCell>{device.name}</TableCell>
            <TableCell align="right">{device.address}</TableCell>
            <TableCell>
              <Tag variant={device.status === 'online' ? 'success' : 'danger'}>{device.status}</Tag>
            </TableCell>
          </TableRow>
        ))}
      </Table>
    );
  },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Loading: Story = { args: { isLoading: true } };
