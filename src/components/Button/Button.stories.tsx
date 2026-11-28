import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { iconNames } from '../Icon/Icon';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { size: 'lg', hierarchy: 'Primary', showIconLeading: false, showIconTrailing: false, children: 'Book now' },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    hierarchy: { control: 'inline-radio', options: ['Primary', 'Link Color'] },
    iconLeading: { control: 'select', options: iconNames },
    iconTrailing: { control: 'select', options: iconNames },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PrimaryDefault: Story = {};
export const PrimaryHover: Story = { args: { 'data-state': 'hover' } as never };
export const PrimaryPressed: Story = { args: { 'data-state': 'pressed' } as never };
export const PrimaryFocus: Story = { args: { 'data-state': 'focus' } as never };
export const PrimaryDisabled: Story = { args: { disabled: true } };
export const PrimaryWithIcon: Story = { args: { showIconLeading: true, iconLeading: 'heart', children: 'Save stay' } };
export const LinkColorDefault: Story = { args: { size: 'md', hierarchy: 'Link Color', children: 'See all' } };
export const LinkColorHover: Story = { args: { size: 'md', hierarchy: 'Link Color', children: 'See all', 'data-state': 'hover' } as never };
export const LinkColorPressed: Story = { args: { size: 'md', hierarchy: 'Link Color', children: 'See all', 'data-state': 'pressed' } as never };
export const LinkColorFocus: Story = { args: { size: 'md', hierarchy: 'Link Color', children: 'See all', 'data-state': 'focus' } as never };
export const LinkColorDisabled: Story = { args: { size: 'md', hierarchy: 'Link Color', children: 'See all', disabled: true } };
