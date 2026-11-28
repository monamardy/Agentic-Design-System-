import type { Meta, StoryObj } from '@storybook/react-vite';
import { NuzulStayCard } from './NuzulStayCard';

const meta = {
  title: 'Components/Stay Card',
  component: NuzulStayCard,
  args: {
    selected: false,
    showBadge: true,
    badgeLabel: 'Guest favourite',
    name: 'Bayt Al Bahr',
    place: 'Sea-view villa in Dibba',
    price: 'AED 1,850',
  },
  decorators: [(Story) => <div className="showcase__cards"><div className="showcase__cell"><Story /></div></div>],
} satisfies Meta<typeof NuzulStayCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Saved: Story = { args: { selected: true } };
export const NoBadge: Story = { args: { showBadge: false, name: 'Cove house', place: 'Beach house in Dibba', price: 'AED 1,240' } };
