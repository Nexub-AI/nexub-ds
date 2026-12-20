import type { Meta, StoryObj } from '@storybook/react';
import { CreditCard, Terminal } from '@nexub/icons';
import { Avatar } from './Avatar.js';
import { AgentAvatar } from './AgentAvatar.js';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  args: {
    name: 'John Doe',
    size: 'md',
  },
};

export const WithStatus: Story = {
  args: { name: 'Ada Lovelace', status: 'away' },
};

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

/** 12.2: an agent is an app tile with an AI mark, so it never looks like a colleague. Same sizes as Avatar. */
export const AgentSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        {sizes.map((size) => (
          <Avatar key={size} name="Ada Lovelace" size={size} />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {sizes.map((size) => (
          <AgentAvatar key={size} name="Payhub agent" icon={<CreditCard />} size={size} />
        ))}
      </div>
    </div>
  ),
};

/** Default bot glyph, an app glyph, category colours, and the mark at the inline end in RTL. */
export const AgentVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <AgentAvatar name="Nexub agent" size="lg" />
        <AgentAvatar name="devX agent" icon={<Terminal />} size="lg" />
        <AgentAvatar name="Payhub agent" icon={<CreditCard />} category="emerald" size="lg" />
        <AgentAvatar name="devX agent" icon={<Terminal />} category="blue" size="lg" />
      </div>
      <div dir="rtl" className="flex items-center gap-4">
        <AgentAvatar name="Payhub agent" icon={<CreditCard />} size="md" />
        <AgentAvatar name="Payhub agent" icon={<CreditCard />} size="xl" />
      </div>
    </div>
  ),
};

const people = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Katherine Johnson', 'Linus Torvalds', 'Margaret Hamilton', 'Tim Berners-Lee', 'Radia Perlman'];

/** 13.0: `person` gives each person a stable hue, the same on web and native. */
export const PersonHues: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {people.map((n) => (
        <Avatar key={n} name={n} person={`${n.toLowerCase().replace(/\s+/g, '.')}@nexub.com`} />
      ))}
    </div>
  ),
};

/** 13.0: the status dot draws in full at every size, ringed in the surface behind it. */
export const StatusAtEverySize: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4 bg-[var(--color-surface-container-low)] p-4">
      {sizes.map((size) => (
        <Avatar key={size} name="Ada Lovelace" person="ada" size={size} status="online" />
      ))}
    </div>
  ),
};

/** 13.0: story rings. `ringColor` is the surface behind, which shows in the gap. */
export const StoryRings: Story = {
  render: () => (
    <div className="flex items-center gap-5 bg-[var(--color-surface)] p-4">
      <Avatar name="Ada Lovelace" person="ada" size="xl" ring="new" ringColor="var(--color-surface)" />
      <Avatar name="Grace Hopper" person="grace" size="xl" ring="seen" ringColor="var(--color-surface)" />
      <Avatar name="Alan Turing" person="alan" size="xl" />
    </div>
  ),
};

/** 13.2: `tone="neutral"`, bold initials in on-surface-variant on surface-container-high, for dense
 *  lists and tables. Person colours stay the default. */
export const Neutral: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar name="Ada Lovelace" tone="neutral" size="xs" />
      <Avatar name="Grace Hopper" tone="neutral" size="sm" />
      <Avatar name="Alan Turing" tone="neutral" />
      <Avatar name="Ada Lovelace" person="ada@example.com" />
    </div>
  ),
};
