import type { Meta, StoryObj } from '@storybook/react';
import { Zap } from '@nexub/icons';
import { Badge } from './Badge.js';
import { AgentBadge } from './AgentBadge.js';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    children: 'Badge',
    tone: 'neutral',
    variant: 'solid',
    size: 'md',
  },
};

export const Dot: Story = {
  args: { dot: true, tone: 'success', 'aria-label': 'Online' },
};

export const Count: Story = {
  args: { count: 120, max: 99, tone: 'danger' },
};

/** 12.2: AgentBadge, for an agent's chat header. A soft Badge with a leading sparkle. */
export const Agent: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <AgentBadge>AI on your own key</AgentBadge>
      <AgentBadge tone="info">Buttons only</AgentBadge>
      <AgentBadge tone="success" icon={<Zap size={14} />}>
        Fast mode
      </AgentBadge>
      <AgentBadge size="sm">AI</AgentBadge>
      <AgentBadge size="lg" category="violet">
        Payhub agent
      </AgentBadge>
    </div>
  ),
};

/** 13.1: soft badges are text on the status tints (status pills). */
export const StatusTints: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="soft" tone="success">Paid</Badge>
      <Badge variant="soft" tone="warning">Pending</Badge>
      <Badge variant="soft" tone="danger">Failed</Badge>
      <Badge variant="soft" tone="info">New</Badge>
      <Badge variant="soft" tone="neutral">Draft</Badge>
    </div>
  ),
};

/** 13.2 calm: `size="sm"` status pills (24px, 12px semibold), soft tones, with and without a `dot`. */
export const SoftStatus: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {[false, true].map((dot) => (
        <div key={String(dot)} className="flex flex-wrap items-center gap-2">
          <Badge size="sm" variant="soft" tone="success" dot={dot}>Paid</Badge>
          <Badge size="sm" variant="soft" tone="warning" dot={dot}>Pending</Badge>
          <Badge size="sm" variant="soft" tone="info" dot={dot}>New</Badge>
          <Badge size="sm" variant="soft" tone="danger" dot={dot}>Failed</Badge>
          <Badge size="sm" variant="soft" tone="neutral" dot={dot}>Draft</Badge>
        </div>
      ))}
    </div>
  ),
};
