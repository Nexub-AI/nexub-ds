import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import axe from 'axe-core';
import { CountBadge } from './CountBadge.js';

describe('CountBadge', () => {
  it('shows the count on a 20px primary pill', () => {
    const { container } = render(<CountBadge count={3} />);
    const badge = container.firstElementChild!;
    expect(badge).toHaveClass('h-5', 'min-w-5', 'rounded-full', 'bg-[var(--color-primary)]', 'text-[var(--color-on-primary)]', 'font-bold');
    expect(badge).toHaveTextContent('3');
  });

  it('caps at 99+ and reads the real count', () => {
    render(<CountBadge count={140} />);
    expect(screen.getByText('99+')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('140 unread')).toHaveClass('sr-only');
  });

  it('max and label', () => {
    render(<CountBadge count={12} max={9} label="12 new messages" />);
    expect(screen.getByText('9+')).toBeInTheDocument();
    expect(screen.getByText('12 new messages')).toBeInTheDocument();
  });

  it('renders nothing at 0 unless showZero', () => {
    const { container, rerender } = render(<CountBadge count={0} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<CountBadge count={0} showZero />);
    expect(container).toHaveTextContent('0');
  });

  it('forwards ref and className', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<CountBadge ref={ref} count={1} className="x" />);
    expect(ref.current).toHaveClass('x');
  });

  it('is axe-clean', async () => {
    const { container } = render(<CountBadge count={5} />);
    expect((await axe.run(container)).violations).toEqual([]);
  });
});
