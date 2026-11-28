import type { Meta, StoryObj } from '@storybook/react-vite';
import { TabBar } from './TabBar';

const meta = {
  title: 'Components/Tab Bar',
  component: TabBar,
  args: { selectedIndex: 0 },
  argTypes: { selectedIndex: { control: { type: 'inline-radio' }, options: [0, 1, 2, 3] } },
  decorators: [(Story) => <div className="showcase__cards"><div className="showcase__cell"><Story /></div></div>],
} satisfies Meta<typeof TabBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ExploreSelected: Story = {};
export const TripsSelected: Story = { args: { selectedIndex: 2 } };
