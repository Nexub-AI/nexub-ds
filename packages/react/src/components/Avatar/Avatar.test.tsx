import * as React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Avatar } from './Avatar.js';

describe('Avatar', () => {
  it('renders initials from name', () => {
    render(<Avatar name="John Doe" />);
    expect(screen.getByText('JD')).toBeInTheDocument();
  });

  it('renders first initial only when single word name', () => {
    render(<Avatar name="John" />);
    expect(screen.getByText('J')).toBeInTheDocument();
  });

  it('forwards className', () => {
    render(<Avatar name="John Doe" className="custom-class" />);
    expect(screen.getByRole('img')).toHaveClass('custom-class');
  });

  it('forwards ref', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<Avatar ref={ref} name="John Doe" />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });

  it('renders image when src is provided', () => {
    const { container } = render(<Avatar src="https://example.com/photo.jpg" name="John Doe" />);
    expect(container.querySelector('img[src]')).toBeInTheDocument();
  });

  it('falls back on image error and retries when src changes', () => {
    const { container, rerender } = render(<Avatar name="Jane Doe" src="/broken.png" />);
    fireEvent.error(container.querySelector('img')!);
    expect(container.querySelector('img')).toBeNull();
    expect(screen.getByText('JD')).toBeInTheDocument();
    rerender(<Avatar name="Jane Doe" src="/fixed.png" />);
    expect(container.querySelector('img')).toHaveAttribute('src', '/fixed.png');
  });

  it('renders fallback when no src or name', () => {
    render(<Avatar fallback={<span data-testid="fallback" />} />);
    expect(screen.getByTestId('fallback')).toBeInTheDocument();
  });

  it('renders badge dot when badge=true', () => {
    const { container } = render(<Avatar name="John Doe" badge />);
    expect(container.querySelector('.absolute')).toBeInTheDocument();
  });

  it('applies aria-label from name', () => {
    render(<Avatar name="Jane Smith" />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', 'Jane Smith');
  });

  it('is decorative without a name (no unlabelled role="img")', () => {
    const { container } = render(<Avatar fallback="N" />);
    expect(screen.queryByRole('img')).toBeNull();
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('keeps role="img" when labelled via aria-label', () => {
    render(<Avatar fallback="N" aria-label="Nexub" />);
    expect(screen.getByRole('img', { name: 'Nexub' })).toBeInTheDocument();
  });

  it('fades the image in once it loads', () => {
    const { container } = render(<Avatar name="Ada" src="/a.png" />);
    const img = container.querySelector('img')!;
    // Not loaded yet after hydration: hidden, then fades in.
    expect(img).toHaveClass('opacity-0', 'transition-opacity');
    fireEvent.load(img);
    expect(img).not.toHaveClass('opacity-0');
  });

  it('shows an already-cached image at once', () => {
    const w = vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(40);
    const c = vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true);
    const { container } = render(<Avatar name="Ada" src="/cached.png" />);
    expect(container.querySelector('img')).not.toHaveClass('opacity-0');
    w.mockRestore();
    c.mockRestore();
  });

  it('status draws a dot and joins the accessible name', () => {
    const { container } = render(<Avatar name="Ada Lovelace" status="away" />);
    expect(screen.getByRole('img', { name: 'Ada Lovelace, Away' })).toBeInTheDocument();
    expect(container.querySelector('.bg-\\[var\\(--color-warning\\)\\]')).toHaveAttribute('aria-hidden', 'true');
  });

  it('badge still works without status', () => {
    const { container } = render(<Avatar name="Ada" badge />);
    expect(container.querySelector('.bg-\\[var\\(--color-success\\)\\]')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Ada' })).toBeInTheDocument();
  });
});

describe('Avatar category (10.3)', () => {
  it('colours the fallback with a category', () => {
    render(<Avatar name="Ada Lovelace" category="violet" />);
    const avatar = screen.getByRole('img', { name: 'Ada Lovelace' });
    expect(avatar.getAttribute('data-category')).toBe('violet');
    expect(avatar.className).toContain('bg-[var(--nx-cat-container)]');
  });

  it('"auto" gives the same name the same colour, never the accent, and nothing without a name', () => {
    const { rerender, container } = render(<Avatar name="Ada Lovelace" category="auto" />);
    const first = screen.getByRole('img').getAttribute('data-category');
    expect(first).toBeTruthy();
    expect(first).not.toBe('accent');
    rerender(<Avatar name="Ada Lovelace" category="auto" />);
    expect(screen.getByRole('img').getAttribute('data-category')).toBe(first);
    rerender(<Avatar category="auto" />);
    expect(container.firstElementChild!.hasAttribute('data-category')).toBe(false);
  });
});

describe('Avatar status change (10.5)', () => {
  it('the dot pops when the status changes, not on first render', () => {
    const dot = (c: HTMLElement) => c.querySelector('.rounded-full.absolute')!;
    const { container, rerender } = render(<Avatar name="Ada" status="online" />);
    expect(dot(container)).not.toHaveClass('nx-tick');
    rerender(<Avatar name="Ada" status="busy" />);
    expect(dot(container)).toHaveClass('nx-tick', 'bg-[var(--color-error)]');
  });
});

describe('Avatar 13.0', () => {
  it('person picks a stable hue from personHue', () => {
    // personHue('alice@nexub.com') === 5
    render(<Avatar name="Alice" person="alice@nexub.com" category="violet" />);
    const avatar = screen.getByRole('img', { name: 'Alice' });
    expect(avatar).toHaveAttribute('data-person', '5');
    expect(avatar).toHaveClass('bg-[var(--color-person-5-container)]', 'text-[var(--color-on-person-5-container)]');
    // person wins over category
    expect(avatar).not.toHaveAttribute('data-category');
  });

  it('without person, nothing changes', () => {
    render(<Avatar name="Alice" />);
    expect(screen.getByRole('img')).not.toHaveAttribute('data-person');
  });

  it('the status dot is not clipped: the avatar box does not hide overflow', () => {
    const { container } = render(<Avatar name="Ada" status="online" size="xs" />);
    const root = screen.getByRole('img');
    expect(root).not.toHaveClass('overflow-hidden');
    const dot = container.querySelector('.rounded-full.absolute')!;
    expect(dot.parentElement).toBe(root);
    expect(dot).toHaveClass('bg-[var(--color-online)]');
    expect(dot.className).toContain('var(--avatar-ring-color,var(--color-surface-container-low))');
  });

  it('ring draws a story ring: new and seen', () => {
    const { rerender } = render(<Avatar name="Ada" ring="new" />);
    expect(screen.getByRole('img')).toHaveAttribute('data-ring', 'new');
    expect(screen.getByRole('img').className).toContain('var(--color-ring-new)');
    rerender(<Avatar name="Ada" ring="seen" />);
    expect(screen.getByRole('img').className).toContain('var(--color-outline-variant)');
    rerender(<Avatar name="Ada" ring="none" />);
    expect(screen.getByRole('img')).not.toHaveAttribute('data-ring');
  });

  it('ringColor sets the surface behind through the CSSOM', () => {
    const { rerender } = render(<Avatar name="Ada" status="online" ringColor="var(--color-surface)" />);
    const root = screen.getByRole('img');
    expect(root.style.getPropertyValue('--avatar-ring-color')).toBe('var(--color-surface)');
    rerender(<Avatar name="Ada" status="online" />);
    expect(root.style.getPropertyValue('--avatar-ring-color')).toBe('');
  });

  it('sizes are 22 / 32 / 40 / 48 / 58px', () => {
    const { rerender } = render(<Avatar name="Ada" size="xs" />);
    expect(screen.getByRole('img')).toHaveClass('h-[1.375rem]');
    rerender(<Avatar name="Ada" size="xl" />);
    expect(screen.getByRole('img')).toHaveClass('h-[3.625rem]');
  });

  it('13.2: tone="neutral" puts bold initials in on-surface-variant on surface-container-high', () => {
    render(<Avatar name="Ada Lovelace" tone="neutral" />);
    const el = screen.getByRole('img');
    expect(el).toHaveAttribute('data-tone', 'neutral');
    expect(el).toHaveClass('bg-[var(--color-surface-container-high)]', 'text-[var(--color-on-surface-variant)]', 'font-bold');
    expect(el).not.toHaveClass('font-medium');
  });

  it('13.2: tone="neutral" wins over person and category', () => {
    render(<Avatar name="Ada Lovelace" person="ada@example.com" category="auto" tone="neutral" />);
    const el = screen.getByRole('img');
    expect(el).not.toHaveAttribute('data-person');
    expect(el).not.toHaveAttribute('data-category');
    expect(el.className).not.toContain('person-');
  });

  it('13.2: person colours stay the default', () => {
    render(<Avatar name="Ada Lovelace" person="ada@example.com" />);
    const el = screen.getByRole('img');
    expect(el).toHaveAttribute('data-person');
    expect(el).not.toHaveAttribute('data-tone');
  });
});
