import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { FilterChip } from './FilterChip.js';

describe('FilterChip', () => {
  it('renders children', () => {
    render(<FilterChip>Category</FilterChip>);
    expect(screen.getByText('Category')).toBeInTheDocument();
  });

  it('forwards className', () => {
    render(<FilterChip className="custom-class">Category</FilterChip>);
    expect(screen.getByRole('button', { name: /category/i })).toHaveClass('custom-class');
  });

  it('forwards ref', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<FilterChip ref={ref}>Category</FilterChip>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it('renders count badge when count is provided', () => {
    render(<FilterChip count={5}>Category</FilterChip>);
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('renders remove button when onRemove is provided', () => {
    render(<FilterChip onRemove={() => {}}>Category</FilterChip>);
    expect(screen.getByRole('button', { name: /remove filter/i })).toBeInTheDocument();
  });

  it('calls onRemove when remove button clicked', () => {
    const onRemove = vi.fn();
    render(<FilterChip onRemove={onRemove}>Category</FilterChip>);
    fireEvent.click(screen.getByRole('button', { name: /remove filter/i }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it('applies selected styles', () => {
    render(<FilterChip selected>Category</FilterChip>);
    expect(screen.getByRole('button', { name: /category/i })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('FilterChip 10.4 consistent controls', () => {
  it('sizes: md is the default, sm and lg change the height', () => {
    const { rerender } = render(<FilterChip count={3}>Category</FilterChip>);
    const shell = () => screen.getByRole('button', { name: /category/i }).parentElement;
    expect(shell()).toHaveClass('h-8', 'px-3', 'text-label-md');
    rerender(<FilterChip count={3} size="sm">Category</FilterChip>);
    expect(shell()).toHaveClass('h-6', 'px-2', 'text-label-sm');
    rerender(<FilterChip count={3} size="lg">Category</FilterChip>);
    expect(shell()).toHaveClass('h-10', 'px-4', 'text-label-lg');
    expect(screen.getByText('3')).toHaveClass('tabular-nums');
  });
});

describe('FilterChip 13.0', () => {
  it('selected is primary-container without a border; unselected has a 1px outline-variant border', () => {
    const { rerender } = render(<FilterChip selected>Open</FilterChip>);
    const shell = () => screen.getByRole('button').parentElement!;
    expect(shell()).toHaveClass('bg-[var(--color-primary-container)]', 'text-[var(--color-on-primary-container)]', 'border-transparent');
    rerender(<FilterChip>Open</FilterChip>);
    expect(shell()).toHaveClass('border', 'border-[var(--color-outline-variant)]');
  });
});

describe('FilterChip 13.2 calm', () => {
  it('unselected is an outlined pill with no fill; selected is filled and semibold with a transparent border', () => {
    const { rerender } = render(<FilterChip>Open</FilterChip>);
    const shell = () => screen.getByRole('button').parentElement!;
    expect(shell()).toHaveClass('rounded-full', 'bg-transparent', 'text-[var(--color-on-surface-variant)]', 'font-medium');
    rerender(<FilterChip selected>Open</FilterChip>);
    expect(shell()).toHaveClass('border', 'border-transparent', 'font-semibold');
  });

  it('the toggle fills the chip so the whole 32px chip is the hit target', () => {
    const { rerender } = render(<FilterChip>Open</FilterChip>);
    expect(screen.getByRole('button')).toHaveClass('self-stretch', '-ms-3', 'ps-3', '-me-3', 'pe-3');
    rerender(<FilterChip onRemove={() => {}}>Open</FilterChip>);
    expect(screen.getByRole('button', { name: 'Open' })).not.toHaveClass('-me-3');
  });
});
