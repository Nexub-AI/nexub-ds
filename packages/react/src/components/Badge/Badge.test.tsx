import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Badge } from './Badge.js';

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('forwards className', () => {
    render(<Badge className="custom-class">Badge</Badge>);
    expect(screen.getByText('Badge').parentElement).toHaveClass('custom-class');
  });

  it('forwards ref', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<Badge ref={ref}>Badge</Badge>);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });

  it('renders leadingIcon', () => {
    render(<Badge leadingIcon={<span data-testid="icon" />}>Badge</Badge>);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('applies size variant', () => {
    render(<Badge size="lg">Badge</Badge>);
    expect(screen.getByText('Badge').parentElement).toHaveClass('px-3');
  });

  it('applies tone', () => {
    render(<Badge tone="success" variant="solid">Badge</Badge>);
    const el = screen.getByText('Badge').parentElement!; // the label is its own span (9.3)
    expect(el.className).toMatch(/color-success/);
  });

  it('dot alone is decorative, or an image when labelled', () => {
    const { container, rerender } = render(<Badge dot tone="success" />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
    rerender(<Badge dot tone="success" aria-label="Online" />);
    expect(screen.getByRole('img', { name: 'Online' })).toHaveClass('rounded-full');
  });

  it('dot sits before the label', () => {
    render(<Badge dot variant="soft">Live</Badge>);
    expect(screen.getByText('Live').parentElement!.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });

  it('count caps at max but reads the full number', () => {
    const { rerender } = render(<Badge count={120} />);
    expect(screen.getByText('99+')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('120')).toHaveClass('sr-only');
    rerender(<Badge count={7} max={9} />);
    expect(screen.getByText('7')).toHaveClass('nx-tick');
    rerender(<Badge count={10} max={9} />);
    expect(screen.getByText('9+')).toBeInTheDocument();
  });
});

describe('Badge category (10.3)', () => {
  it('a category wins over tone and sets data-category', () => {
    render(<Badge category="pink" tone="success" variant="soft">Design</Badge>);
    const badge = screen.getByText('Design').closest('[data-category]')!;
    expect(badge.getAttribute('data-category')).toBe('pink');
    expect(badge.className).toContain('bg-[var(--nx-cat-container)]');
    expect(badge.className).not.toContain('success');
  });

  it('outline uses the category text colour', () => {
    render(<Badge category="cyan" variant="outline">Ops</Badge>);
    expect(screen.getByText('Ops').closest('[data-category]')!.className).toContain('text-[var(--nx-cat)]');
  });

  it('13.1 soft is text on the status tint', () => {
    const pairs = { neutral: 'neutral', info: 'info', success: 'success', warning: 'warning', danger: 'error' } as const;
    for (const [tone, role] of Object.entries(pairs)) {
      const { unmount } = render(<Badge variant="soft" tone={tone as keyof typeof pairs}>{tone}</Badge>);
      expect(screen.getByText(tone).closest('span[class*="inline-flex"]')).toHaveClass(
        `bg-[var(--color-${role}-tint)]`,
        `text-[var(--color-on-${role}-tint)]`,
      );
      unmount();
    }
  });
});

describe('Badge 13.2 calm', () => {
  it('sm is a 24px pill, 12px semibold, 9px padding', () => {
    render(<Badge size="sm">Paid</Badge>);
    expect(screen.getByText('Paid').parentElement).toHaveClass(
      'h-[var(--badge-h-sm,1.5rem)]',
      'px-[0.5625rem]',
      'text-label-sm',
      'font-semibold',
      'rounded-[var(--badge-radius,9999px)]',
      'gap-1.5',
    );
  });

  it('dot with a label is a 6px aria-hidden circle in currentColor, before the label', () => {
    render(<Badge dot variant="soft" tone="success" size="sm">Paid</Badge>);
    const badge = screen.getByText('Paid').parentElement!;
    const dot = badge.firstElementChild!;
    expect(dot).toHaveAttribute('aria-hidden', 'true');
    expect(dot).toHaveClass('size-1.5', 'rounded-full', 'bg-current');
  });

  it('variant="soft" applies the tone pair; neutral too', () => {
    const { rerender } = render(<Badge variant="soft" tone="warning">Pending</Badge>);
    expect(screen.getByText('Pending').parentElement).toHaveClass('bg-[var(--color-warning-tint)]');
    rerender(<Badge variant="soft" tone="neutral">Pending</Badge>);
    expect(screen.getByText('Pending').parentElement).toHaveClass('bg-[var(--color-neutral-tint)]');
  });
});
