import { type Meta, type StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/button';
import { Input } from '@/components/input';
import { FormGroup } from './form-group';

const meta = {
  title: 'Components/FormGroup',
  component: FormGroup,
  render: () => (
    <FormGroup>
      <Input value="192.168.1.10" ariaLabel="Address" onChange={() => {}} />
      <Button label="Apply" />
    </FormGroup>
  ),
} satisfies Meta<typeof FormGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
