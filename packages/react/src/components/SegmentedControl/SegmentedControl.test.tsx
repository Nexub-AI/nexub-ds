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

  it('13.2: a pill track with a 3px inset; 28px pill items', () => {
    render(
      <SegmentedControl.Root defaultValue="list" aria-label="View mode">
        <SegmentedControl.Item value="list">List</SegmentedControl.Item>
      </SegmentedControl.Root>,
    );
    expect(screen.getByRole('radiogroup')).toHaveClass('rounded-full', 'bg-[var(--color-surface-container)]', 'p-[0.1875rem]', 'gap-0.5');
    expect(screen.getByRole('radio')).toHaveClass('h-7', 'rounded-full', 'nx-hit');
  });

  it('13.2 icon: icon-only items are 32px wide and named by aria-label', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(
      <SegmentedControl.Root defaultValue="list" aria-label="Layout">
        <SegmentedControl.Item value="list" icon={<svg data-testid="i-list" />} aria-label="List view" />
        <SegmentedControl.Item value="grid" icon={<svg data-testid="i-grid" />}>
          Grid
        </SegmentedControl.Item>
      </SegmentedControl.Root>,
    );
    const iconOnly = screen.getByRole('radio', { name: 'List view' });
    expect(iconOnly).toHaveClass('w-8', 'h-7');
    expect(iconOnly).toContainElement(screen.getByTestId('i-list'));
    const withLabel = screen.getByRole('radio', { name: 'Grid' });
    expect(withLabel).not.toHaveClass('w-8');
    expect(withLabel.firstElementChild).toContainElement(screen.getByTestId('i-grid'));
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });
});
