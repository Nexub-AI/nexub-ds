import * as React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, it, expect, vi } from 'vitest';
import { Button } from './Button.js';

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('forwards className', () => {
    render(<Button className="custom-class">Button</Button>);
    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });

  it('forwards ref', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Button</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Button</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('loading blocks clicks without disabling (focus is kept)', () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Save</Button>);
    const btn = screen.getByRole('button', { name: 'Save' });
    expect(btn).not.toBeDisabled();
    expect(btn).toHaveAttribute('aria-busy', 'true');
    expect(btn).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders as child element with asChild', () => {
    render(
      <Button asChild>
        <a href="#">Link</a>
      </Button>,
    );
    expect(screen.getByRole('link')).toBeInTheDocument();
  });

  it('applies fullWidth class', () => {
    render(<Button fullWidth>Button</Button>);
    expect(screen.getByRole('button')).toHaveClass('w-full');
  });

  it('recolors with a semantic tone', () => {
    render(<Button tone="success">Save</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-[var(--color-success)]');
  });

  describe('status', () => {
    it('idle buttons render no live region', () => {
      const { container } = render(<Button>Save</Button>);
      expect(container.querySelector('[role="status"]')).toBeNull();
    });

    it('announces each status through a sibling live region', () => {
      const { rerender } = render(<Button status="idle">Save</Button>);
      const region = screen.getByRole('status');
      expect(region).toHaveTextContent('');
      expect(screen.getByRole('button').contains(region)).toBe(false);
      rerender(<Button status="loading">Save</Button>);
      expect(region).toHaveTextContent('Loading');
      rerender(<Button status="success">Save</Button>);
      expect(region).toHaveTextContent('Done');
      rerender(<Button status="error" errorLabel="Could not save">Save</Button>);
      expect(region).toHaveTextContent('Could not save');
    });

    it('keeps the label in flow under the spinner (no layout shift)', () => {
      render(<Button status="loading" leadingIcon={<svg data-testid="lead" />}>Save</Button>);
      // The text sits in its own shrinkable span (9.3); the flow wrapper is its parent.
      const label = screen.getByText('Save').parentElement!;
      expect(label).toHaveClass('contents', 'text-transparent');
      expect(screen.getByRole('button').querySelector('.animate-spin')).not.toBeNull();
    });

    it('success draws a check over the label', () => {
      render(<Button status="success">Save</Button>);
      const btn = screen.getByRole('button', { name: 'Save' });
      expect(btn.querySelector('.nx-check-draw')).not.toBeNull();
      expect(btn).not.toHaveAttribute('aria-disabled');
    });

    it('successLabel replaces the label', () => {
      render(<Button status="success" successLabel="Saved">Save</Button>);
      expect(screen.getByRole('button', { name: 'Saved' })).toBeInTheDocument();
      expect(screen.getByRole('status')).toHaveTextContent('Saved');
    });

    it('error shakes without changing tone', () => {
      const onClick = vi.fn();
      render(<Button status="error" tone="info" onClick={onClick}>Save</Button>);
      const btn = screen.getByRole('button');
      expect(btn).toHaveClass('nx-shake', 'bg-[var(--color-info)]');
      fireEvent.click(btn);
      expect(onClick).toHaveBeenCalledOnce();
    });

    it('asChild ignores status visuals', () => {
      render(
        <Button asChild status="loading">
          <a href="#x">Link</a>
        </Button>,
      );
      expect(screen.getByRole('link')).not.toHaveAttribute('aria-busy');
      expect(screen.queryByRole('status')).toBeNull();
    });

    it('delays the spinner 150ms, then keeps it at least 400ms', () => {
      vi.useFakeTimers();
      try {
        const { rerender } = render(<Button loading={false}>Save</Button>);
        const spin = () => screen.getByRole('button').querySelector('.animate-spin');
        rerender(<Button loading>Save</Button>);
        expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
        expect(spin()).toBeNull();
        act(() => vi.advanceTimersByTime(150));
        expect(spin()).not.toBeNull();
        rerender(<Button loading={false}>Save</Button>);
        act(() => vi.advanceTimersByTime(300));
        expect(spin()).not.toBeNull();
        act(() => vi.advanceTimersByTime(100));
        expect(spin()).toBeNull();
        // A fast load never shows it.
        rerender(<Button loading>Save</Button>);
        act(() => vi.advanceTimersByTime(100));
        rerender(<Button loading={false}>Save</Button>);
        act(() => vi.advanceTimersByTime(500));
        expect(spin()).toBeNull();
      } finally {
        vi.useRealTimers();
      }
    });

    it('keeps both labels in one grid cell when successLabel is set (stable width)', () => {
      const { rerender } = render(<Button status="idle" successLabel="Saved">Save</Button>);
      expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
      expect(screen.getByText('Saved')).toHaveClass('invisible');
      rerender(<Button status="success" successLabel="Saved">Save</Button>);
      expect(screen.getByText('Save')).toHaveClass('invisible');
      expect(screen.getByRole('button').querySelector('.nx-check-draw')?.closest('span')).not.toHaveClass('invisible');
    });

    it('a submit button shows loading while its form action is pending', async () => {
      let resolve!: () => void;
      const action = () => new Promise<void>((r) => (resolve = r));
      render(
        <form action={action}>
          <Button type="submit">Send</Button>
          <Button type="button">Other</Button>
        </form>,
      );
      fireEvent.click(screen.getByRole('button', { name: 'Send' }));
      expect(await screen.findByRole('button', { name: 'Send' })).toHaveAttribute('aria-busy', 'true');
      expect(screen.getByRole('button', { name: 'Other' })).not.toHaveAttribute('aria-busy');
      await act(async () => resolve());
      expect(screen.getByRole('button', { name: 'Send' })).not.toHaveAttribute('aria-busy');
    });

    it('renders no inline style (strict CSP)', () => {
      const html = renderToString(<Button status="success">Save</Button>);
      expect(html).not.toContain('style="');
    });
  });

  it('defaults to filled', () => {
    render(<Button>Go</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('data-variant', 'filled');
  });

  it('a text label can shrink and end in an ellipsis; the button is capped at its container (9.3)', () => {
    render(<Button>{'A very long label '.repeat(12)}</Button>);
    expect(screen.getByRole('button')).toHaveClass('max-w-full');
    expect(screen.getByRole('button').querySelector('span.truncate')).toHaveClass('min-w-0');
  });
});

describe('Button tonal tones (10.3)', () => {
  it('variant="tonal" with a tone uses the container pair, other variants the solid role', () => {
    const { rerender } = render(<Button variant="tonal" tone="success">Save</Button>);
    expect(screen.getByRole('button').className).toContain('bg-[var(--color-success-container)]');
    rerender(<Button tone="success">Save</Button>);
    expect(screen.getByRole('button').className).toContain('bg-[var(--color-success)]');
  });
});

describe('Button 13.2 calm', () => {
  it('is a pill at every variant, with a 6px icon gap', () => {
    for (const variant of ['filled', 'tonal', 'outlined', 'text', 'glass'] as const) {
      const { unmount } = render(<Button variant={variant}>Go</Button>);
      expect(screen.getByRole('button')).toHaveClass('rounded-full', 'gap-1.5');
      expect(screen.getByRole('button').className).not.toContain('rounded-shape-control');
      unmount();
    }
  });

  it('md is 36px, 0 14px, 13.5px semibold; lg is the 40px control', () => {
    const { rerender } = render(<Button>Go</Button>);
    expect(screen.getByRole('button')).toHaveClass(
      'h-[calc(var(--size-control-md)-0.25rem)]',
      'px-3.5',
      'text-[0.84375rem]',
      'font-semibold',
    );
    rerender(<Button size="lg">Go</Button>);
    expect(screen.getByRole('button')).toHaveClass('h-control-md', 'px-4', 'text-label-lg', 'font-semibold');
    rerender(<Button size="sm">Go</Button>);
    expect(screen.getByRole('button')).toHaveClass('h-control-sm', 'px-3', 'text-label-md');
  });

  it('tonal is surface-container on on-surface, hovering to surface-container-high (override vars first)', () => {
    render(<Button variant="tonal">Go</Button>);
    expect(screen.getByRole('button')).toHaveClass(
      'bg-[var(--button-tonal-bg,var(--color-surface-container))]',
      'text-[var(--button-tonal-fg,var(--color-on-surface))]',
      'hover:bg-[var(--button-tonal-hover-bg,var(--button-tonal-bg,var(--color-surface-container-high)))]',
    );
  });

  it('text has no fill, on-surface-variant, and a surface-container hover fill', () => {
    render(<Button variant="text">Go</Button>);
    expect(screen.getByRole('button')).toHaveClass(
      'bg-transparent',
      'text-[var(--button-text-fg,var(--color-on-surface-variant))]',
      'hover:bg-[var(--button-text-hover-bg,var(--color-surface-container))]',
    );
  });

  it('a tone wins over the tonal/text hover fill', () => {
    const { rerender } = render(<Button variant="tonal" tone="danger">Delete</Button>);
    let cls = screen.getByRole('button').className;
    expect(cls).toContain('hover:bg-[var(--color-error-container)]');
    expect(cls).not.toContain('--button-tonal-hover-bg');
    rerender(<Button variant="text" tone="info">Info</Button>);
    cls = screen.getByRole('button').className;
    expect(cls).toContain('hover:bg-[var(--color-info)]');
    expect(cls).not.toContain('--button-text-hover-bg');
  });
});
