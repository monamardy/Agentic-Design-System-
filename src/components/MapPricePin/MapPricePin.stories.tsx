import type { Meta, StoryObj } from '@storybook/react-vite';
import { MapPricePin } from './MapPricePin';

const meta = {
  title: 'Components/Map Price Pin',
  component: MapPricePin,
  args: { price: 'AED 980' },
  decorators: [(Story) => <div className="showcase__cards"><div className="showcase__cell"><Story /></div></div>],
} satisfies Meta<typeof MapPricePin>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { price: 'AED 1,850', selected: true } };
