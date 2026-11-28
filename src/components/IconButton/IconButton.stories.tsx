import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './IconButton';
import { iconNames } from '../Icon/Icon';

const meta = {
  title: 'Components/Icon Button',
  component: IconButton,
  args: { icon: 'bell-01', label: 'Notifications' },
  argTypes: { icon: { control: 'select', options: iconNames } },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Focus: Story = { args: { 'data-state': 'focus' } as never };
export const Filters: Story = { args: { icon: 'sliders-01', label: 'Filters' } };
export const SaveOff: Story = { args: { icon: 'heart', label: 'Save', pressed: false } };
export const SaveOn: Story = { args: { icon: 'heart', label: 'Saved', pressed: true } };
