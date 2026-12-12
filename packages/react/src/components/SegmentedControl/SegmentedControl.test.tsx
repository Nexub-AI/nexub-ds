import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SegmentedControl } from './SegmentedControl.js';

describe('SegmentedControl', () => {
  it('renders items', () => {
    render(
      <SegmentedControl.Root aria-label="View mode">
        <SegmentedControl.Item value="list">List</SegmentedControl.Item>
        <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
      </SegmentedControl.Root>,
    );
    expect(screen.getByRole('radio', { name: /list/i })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /grid/i })).toBeInTheDocument();
  });

  it('forwards className on Root', () => {
    render(
      <SegmentedControl.Root aria-label="View mode" className="custom-root">
        <SegmentedControl.Item value="list">List</SegmentedControl.Item>
      </SegmentedControl.Root>,
    );
    expect(screen.getByRole('radiogroup')).toHaveClass('custom-root');
  });

  it('forwards className on Item', () => {
    render(
      <SegmentedControl.Root aria-label="View mode">
        <SegmentedControl.Item value="list" className="custom-item">List</SegmentedControl.Item>
      </SegmentedControl.Root>,
    );
    expect(screen.getByRole('radio', { name: /list/i })).toHaveClass('custom-item');
  });

  it('forwards ref on Root', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <SegmentedControl.Root ref={ref} aria-label="View mode">
        <SegmentedControl.Item value="list">List</SegmentedControl.Item>
      </SegmentedControl.Root>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('clicking item changes value', () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl.Root aria-label="View mode" onValueChange={onValueChange}>
        <SegmentedControl.Item value="list">List</SegmentedControl.Item>
        <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
      </SegmentedControl.Root>,
    );
    fireEvent.click(screen.getByRole('radio', { name: /grid/i }));
    expect(onValueChange).toHaveBeenCalledWith('grid');
  });

  it('13.1 count: a muted tabular number after the label, part of the name', () => {
    render(
      <SegmentedControl.Root defaultValue="open" aria-label="Status">
        <SegmentedControl.Item value="open" count={12}>
          Open
        </SegmentedControl.Item>
      </SegmentedControl.Root>,
    );
    const item = screen.getByRole('radio', { name: 'Open 12' });
    const count = item.querySelector('[data-nx="segment-count"]');
    expect(count).toHaveTextContent('12');
    expect(count).toHaveClass('tabular-nums', 'text-[var(--color-on-surface-muted)]');
  });

  it('13.1 tone="attention": the count is a CountBadge read as the number', () => {
    render(
      <SegmentedControl.Root defaultValue="all" aria-label="Queue">
        <SegmentedControl.Item value="all">All</SegmentedControl.Item>
        <SegmentedControl.Item value="review" count={3} tone="attention">
          Review
        </SegmentedControl.Item>
      </SegmentedControl.Root>,
    );
    const item = screen.getByRole('radio', { name: 'Review 3' });
    expect(item.querySelector('[data-nx="count-badge"]')).toBeInTheDocument();
  });
});
