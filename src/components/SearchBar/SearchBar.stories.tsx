import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchBar } from './SearchBar';

const meta = {
  title: 'Components/Search Bar',
  component: SearchBar,
  args: { query: 'Dibba, Fujairah', details: '12 to 15 Dec, 4 guests' },
  decorators: [(Story) => <div className="showcase__cards"><div className="showcase__cell"><Story /></div></div>],
} satisfies Meta<typeof SearchBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const NoBack: Story = { args: { showBack: false } };

