import type { Meta, StoryObj } from '@storybook/react';
import { AvatarGroup } from './AvatarGroup.js';
import { Avatar } from '../Avatar/Avatar.js';

const meta: Meta<typeof AvatarGroup> = {
  title: 'Components/AvatarGroup',
  component: AvatarGroup,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof AvatarGroup>;

export const Default: Story = {
  render: (args) => (
    <AvatarGroup {...args}>
      <Avatar name="Alice Smith" />
      <Avatar name="Bob Jones" />
      <Avatar name="Carol White" />
      <Avatar name="Dave Brown" />
      <Avatar name="Eve Davis" />
    </AvatarGroup>
  ),
  args: {
    max: 3,
    size: 'md',
    spacing: 'md',
  },
};

/** 13.2: each avatar gets a 2px --color-card ring, so the overlaps read on a card or the page panel. */
export const OnCard: Story = {
  render: () => (
    <div className="flex flex-col gap-4 rounded-[1.25rem] border border-[color:var(--color-card-edge)] bg-[var(--color-card)] p-6">
      <AvatarGroup max={4}>
        <Avatar name="Alice Smith" person="alice" />
        <Avatar name="Bob Jones" person="bob" />
        <Avatar name="Carol White" person="carol" />
        <Avatar name="Dave Brown" person="dave" />
        <Avatar name="Eve Davis" person="eve" />
      </AvatarGroup>
      <AvatarGroup size="sm">
        <Avatar name="Alice Smith" tone="neutral" />
        <Avatar name="Bob Jones" tone="neutral" />
        <Avatar name="Carol White" tone="neutral" />
      </AvatarGroup>
    </div>
  ),
};
