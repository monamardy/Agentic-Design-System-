import type { Meta, StoryObj } from '@storybook/react-vite';
import { SignInButton } from './SignInButton';

const meta = {
  title: 'Components/Sign In Button',
  component: SignInButton,
  args: { provider: 'Apple' },
  decorators: [(Story) => <div className="showcase__cards"><div className="showcase__cell"><Story /></div></div>],
} satisfies Meta<typeof SignInButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Google: Story = { args: { provider: 'Google' } };
export const Email: Story = { args: { provider: 'Email' } };
