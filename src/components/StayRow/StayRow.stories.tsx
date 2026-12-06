import type { Meta, StoryObj } from '@storybook/react-vite';
import { StayRow } from './StayRow';

const meta = {
  title: 'Components/Stay Row',
  component: StayRow,
  args: { name: 'Bayt Al Bahr', description: 'Villa, 3 bedrooms', imageSrc: '/photos/e0584b41.jpg' },
  decorators: [(Story) => <div className="showcase__cards"><div className="showcase__cell"><Story /></div></div>],
} satisfies Meta<typeof StayRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

