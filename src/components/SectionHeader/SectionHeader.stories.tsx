import type { Meta, StoryObj } from '@storybook/react-vite';
import { SectionHeader } from './SectionHeader';

const meta = {
  title: 'Components/Section Header',
  component: SectionHeader,
  args: { title: 'Stays for you', actionLabel: 'See all', showAction: true },
  decorators: [(Story) => <div className="showcase__cards"><div className="showcase__cell"><Story /></div></div>],
} satisfies Meta<typeof SectionHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoAction: Story = { args: { showAction: false } };
