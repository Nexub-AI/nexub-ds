import type { Meta, StoryObj } from '@storybook/react';
import { FilterChip } from './FilterChip.js';

const meta: Meta<typeof FilterChip> = {
  title: 'Components/FilterChip',
  component: FilterChip,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof FilterChip>;

export const Default: Story = {
  args: {
    children: 'Category',
    selected: false,
    count: 3,
  },
};

/** 10.4: the three sizes, with a count. */
export const ConsistentControls: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <FilterChip key={size} size={size} count={12}>
          {size}
        </FilterChip>
      ))}
      <FilterChip size="sm" selected count={3} onRemove={() => {}}>
        selected
      </FilterChip>
    </div>
  ),
};

/** 13.2 calm: unselected is an outlined pill; selected fills with primary-container. */
export const SelectedRow: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <FilterChip selected>All</FilterChip>
      <FilterChip>Paid</FilterChip>
      <FilterChip>Pending</FilterChip>
      <FilterChip selected count={4}>Failed</FilterChip>
      <FilterChip onRemove={() => {}}>Removable</FilterChip>
      <FilterChip disabled>Disabled</FilterChip>
    </div>
  ),
};
