import type { Meta, StoryObj } from '@storybook/react-vite';
import { MapStayCard } from './MapStayCard';

const meta = {
  title: 'Components/Map Stay Card',
  component: MapStayCard,
  args: { name: 'Bayt Al Bahr', description: 'Villa, 3 bedrooms', rating: '4.92', reviews: '86', price: 'AED 1,850', total: 'AED 6,090 total', imageSrc: '/photos/e0584b41.jpg' },
  decorators: [(Story) => <div className="showcase__cards"><div className="showcase__cell"><Story /></div></div>],
} satisfies Meta<typeof MapStayCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
