import type { Meta, StoryObj } from '@storybook/react';
import { CountBadge } from './CountBadge.js';

const meta: Meta<typeof CountBadge> = {
  title: 'Components/CountBadge',
  component: CountBadge,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof CountBadge>;

export const Default: Story = {
  args: { count: 3 },
};

/** 1, 2 digits and the 99+ cap. */
export const Counts: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <CountBadge count={1} />
      <CountBadge count={12} />
      <CountBadge count={99} />
      <CountBadge count={140} />
    </div>
  ),
};
