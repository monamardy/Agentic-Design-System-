import type { Meta, StoryObj } from '@storybook/react-vite';
import { Destination } from './Destination';

const meta = {
  title: 'Components/Destination',
  component: Destination,
  args: { label: 'Liwa', imageSrc: '/photos/06fa1de4.jpg' },
  decorators: [(Story) => <div className="showcase__cards"><div className="showcase__cell"><Story /></div></div>],
} satisfies Meta<typeof Destination>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoPhoto: Story = { args: { imageSrc: undefined } };
