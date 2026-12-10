import type { Meta, StoryObj } from '@storybook/react-vite';
import { FilterChip } from './FilterChip';

const meta = {
  title: 'Components/Filter Chip',
  component: FilterChip,
  args: { label: 'Pool', selected: false, showDropdown: false },
  decorators: [(Story) => <div className="showcase__cards"><div className="showcase__cell"><Story /></div></div>],
} satisfies Meta<typeof FilterChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
export const Dropdown: Story = { args: { label: 'Price', showDropdown: true } };
export const Disabled: Story = { args: { disabled: true } };
