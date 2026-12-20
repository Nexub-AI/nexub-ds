import * as React from 'react';
import type { Meta } from '@storybook/react';
import { Apps, Calendar, Menu, Users } from '@nexub/icons';
import { SegmentedControl } from './SegmentedControl.js';

const meta: Meta = {
  title: 'Components/SegmentedControl',
};

export default meta;

export const Default = () => (
  <SegmentedControl.Root aria-label="View mode">
    <SegmentedControl.Item value="list">List</SegmentedControl.Item>
    <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
    <SegmentedControl.Item value="table">Table</SegmentedControl.Item>
  </SegmentedControl.Root>
);

/** A selection, in every size: the thumb sits under the selected item. */
export const Selected = () => (
  <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
    {(['sm', 'md', 'lg'] as const).map((size) => (
      <SegmentedControl.Root key={size} size={size} defaultValue="grid" aria-label={`View mode (${size})`}>
        <SegmentedControl.Item value="list">List</SegmentedControl.Item>
        <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
        <SegmentedControl.Item value="table">Table</SegmentedControl.Item>
      </SegmentedControl.Root>
    ))}
  </div>
);

/** An icon before the label: the item spaces them, no className needed. */
export const WithIcons = () => (
  <SegmentedControl.Root defaultValue="board" aria-label="View">
    <SegmentedControl.Item value="board"><Apps size={14} />Board</SegmentedControl.Item>
    <SegmentedControl.Item value="calendar"><Calendar size={14} />Calendar</SegmentedControl.Item>
    <SegmentedControl.Item value="team"><Users size={14} />Team</SegmentedControl.Item>
  </SegmentedControl.Root>
);

/** 13.1: `count` after the label; `tone="attention"` shows it as a CountBadge. */
export const Counts = () => (
  <SegmentedControl.Root defaultValue="open" aria-label="Orders" size="sm">
    <SegmentedControl.Item value="open" count={24}>Open</SegmentedControl.Item>
    <SegmentedControl.Item value="review" count={3} tone="attention">Review</SegmentedControl.Item>
    <SegmentedControl.Item value="closed" count={318}>Closed</SegmentedControl.Item>
  </SegmentedControl.Root>
);

/** 13.2: `icon` with no label makes an icon-only item (32px wide); name it with `aria-label`. */
export const IconOnly = () => (
  <SegmentedControl.Root defaultValue="board" aria-label="Layout">
    <SegmentedControl.Item value="list" icon={<Menu size={16} />} aria-label="List" />
    <SegmentedControl.Item value="board" icon={<Apps size={16} />} aria-label="Board" />
    <SegmentedControl.Item value="calendar" icon={<Calendar size={16} />} aria-label="Calendar" />
  </SegmentedControl.Root>
);
