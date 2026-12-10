import * as React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import axe from 'axe-core';
import { ListRow } from './ListRow.js';
import { Avatar } from '../Avatar/Avatar.js';

describe('ListRow', () => {
  it('is a button by default with the title, meta and secondary line', () => {
    const onClick = vi.fn();
    render(<ListRow title="Ada Lovelace" meta="09:41" secondary="See you at 10" onClick={onClick} />);
    const row = screen.getByRole('button', { name: /Ada Lovelace/ });
    expect(row).toHaveAttribute('type', 'button');
    expect(row).toHaveClass('p-3', 'rounded-[var(--radius-xl)]', 'hover:bg-[var(--color-surface-container-high)]');
    expect(screen.getByText('09:41')).toHaveClass('text-[var(--color-on-surface-muted)]');
    expect(screen.getByText('See you at 10')).toHaveClass('text-[var(--color-on-surface-variant)]', 'truncate');
    fireEvent.click(row);
    expect(onClick).toHaveBeenCalled();
  });

  it('selected: --color-selected and aria-current', () => {
    render(<ListRow title="Ada" selected />);
    const row = screen.getByRole('button');
    expect(row).toHaveClass('bg-[var(--color-selected)]');
    expect(row).toHaveAttribute('aria-current', 'true');
    expect(row).toHaveAttribute('data-selected');
  });

  it('unread count: meta and secondary change colour and a CountBadge shows', () => {
    const { container } = render(<ListRow title="Ada" meta="09:41" secondary="Hi" unread={3} />);
    expect(screen.getByText('09:41')).toHaveClass('text-[var(--color-on-primary-container)]');
    expect(screen.getByText('Hi')).toHaveClass('text-[var(--color-on-surface)]');
    expect(container.querySelector('[data-nx="count-badge"]')).toHaveTextContent('3');
    expect(screen.getByRole('button')).toHaveAccessibleName(/3 unread/);
  });

  it('unread true: an 8px primary dot, read as "Unread"', () => {
    const { container } = render(<ListRow title="Ada" secondary="Hi" unread />);
    const dot = container.querySelector('[data-nx="unread-dot"]')!;
    expect(dot).toHaveClass('h-2', 'w-2', 'bg-[var(--color-primary)]');
    expect(screen.getByRole('button')).toHaveAccessibleName(/Unread/);
  });

  it('badge replaces the unread badge', () => {
    render(<ListRow title="Ada" unread={2} badge={<span>Muted</span>} />);
    expect(screen.getByText('Muted')).toBeInTheDocument();
    expect(screen.queryByText('2')).toBeNull();
  });

  it('href renders a link with aria-current="page" when selected', () => {
    render(<ListRow title="Inbox" href="/inbox" selected />);
    const link = screen.getByRole('link', { name: 'Inbox' });
    expect(link).toHaveAttribute('href', '/inbox');
    expect(link).toHaveAttribute('aria-current', 'page');
  });

  it('drops unsafe hrefs', () => {
    render(<ListRow title="X" href="javascript:alert(1)" />);
    expect(screen.getByText('X').closest('a')).not.toHaveAttribute('href');
  });

  it('role="option" for a listbox, with aria-selected', () => {
    render(
      <div role="listbox" aria-label="Chats">
        <ListRow role="option" title="Ada" selected />
        <ListRow role="option" title="Grace" />
      </div>,
    );
    expect(screen.getByRole('option', { name: 'Ada' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('option', { name: 'Grace' })).toHaveAttribute('aria-selected', 'false');
  });

  it('disabled button', () => {
    render(<ListRow title="Ada" disabled />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('forwards ref', () => {
    const ref = React.createRef<HTMLElement>();
    render(<ListRow ref={ref} title="Ada" />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it('is axe-clean in a list', async () => {
    const { container } = render(
      <ul aria-label="Chats">
        <li>
          <ListRow leading={<Avatar name="Ada Lovelace" person="ada" />} title="Ada Lovelace" meta="09:41" secondary="See you" unread={2} selected />
        </li>
        <li>
          <ListRow href="/c/grace" leading={<Avatar name="Grace Hopper" person="grace" />} title="Grace Hopper" meta="Mon" secondary="Thanks" unread />
        </li>
      </ul>,
    );
    expect((await axe.run(container)).violations).toEqual([]);
  });
});
