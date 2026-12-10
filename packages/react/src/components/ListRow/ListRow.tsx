'use client';

import * as React from 'react';
import { cn } from '../../utils/cn.js';
import { safeHref } from '../../utils/safeHref.js';
import { useNexubMessages } from '../NexubProvider/NexubProvider.js';
import { CountBadge } from '../CountBadge/CountBadge.js';

type Shared = {
  /** Leading slot, usually an `Avatar`. */
  leading?: React.ReactNode;
  /** The first line. */
  title: React.ReactNode;
  /** Trailing text on the first line, usually the time ("09:41"). */
  meta?: React.ReactNode;
  /** The second line, e.g. the last message. Truncated to one line. */
  secondary?: React.ReactNode;
  /**
   * Unread: the meta turns on-primary-container, the secondary line on-surface, and a badge shows:
   * a `CountBadge` for a number, an 8px primary dot for `true`.
   */
  unread?: boolean | number;
  /** Trailing badge on the second line. Replaces the unread badge when set. */
  badge?: React.ReactNode;
  /** The current row: `--color-selected` behind it, and `aria-current` / `aria-selected`. */
  selected?: boolean;
  disabled?: boolean;
};

type RowAsButton = Shared &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'disabled'> & { href?: undefined; role?: undefined };
type RowAsLink = Shared &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> & { href: string; role?: undefined };
type RowAsOption = Shared &
  Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'role'> & { role: 'option'; href?: undefined };

/**
 * `href` renders a link (`aria-current="page"` when selected), `role="option"` an option for a
 * listbox you manage (`aria-selected`), and otherwise a button (`aria-current` when selected).
 */
export type ListRowProps = RowAsButton | RowAsLink | RowAsOption;

/**
 * 13.0: a conversation or inbox row: 12px padding, 16px corners, no dividers.
 * Hover is surface-container-high, selected `--color-selected`; focus is the system ring.
 */
export const ListRow = React.forwardRef<HTMLElement, ListRowProps>((allProps, ref) => {
  const { leading, title, meta, secondary, unread, badge, selected = false, disabled = false, className, ...rest } =
    allProps;
  const messages = useNexubMessages();
  const count = typeof unread === 'number' && unread > 0 ? unread : 0;
  const isUnread = count > 0 || unread === true;

  const trailing =
    badge ??
    (count > 0 ? (
      <CountBadge count={count} />
    ) : unread === true ? (
      <span data-nx="unread-dot" className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]">
        <span className="sr-only">{messages.unread}</span>
      </span>
    ) : null);

  const body = (
    <>
      {leading && <span className="flex shrink-0">{leading}</span>}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex min-w-0 items-baseline gap-2">
          <span
            className={cn(
              'min-w-0 flex-1 truncate text-body-md text-[var(--color-on-surface)]',
              isUnread ? 'font-semibold' : 'font-medium',
            )}
          >
            {title}
          </span>
          {meta && (
            <span
              data-nx="list-row-meta"
              className={cn(
                'shrink-0 text-label-sm tabular-nums',
                isUnread ? 'text-[var(--color-on-primary-container)]' : 'text-[var(--color-on-surface-muted)]',
              )}
            >
              {meta}
            </span>
          )}
        </span>
        {(secondary || trailing) && (
          <span className="flex min-w-0 items-center gap-2">
            <span
              data-nx="list-row-secondary"
              className={cn(
                'min-w-0 flex-1 truncate text-body-sm',
                isUnread ? 'text-[var(--color-on-surface)]' : 'text-[var(--color-on-surface-variant)]',
              )}
            >
              {secondary}
            </span>
            {trailing}
          </span>
        )}
      </span>
    </>
  );

  const classes = cn(
    'flex w-full min-w-0 items-center gap-3 rounded-[var(--radius-xl)] p-3 text-start no-underline',
    'transition-colors duration-effects-fast ease-effects-fast',
    selected
      ? 'bg-[var(--color-selected)]'
      : 'bg-transparent hover:bg-[var(--color-surface-container-high)] active:bg-[var(--color-surface-container-high)]',
    disabled
      ? 'pointer-events-none text-[var(--color-text-disabled)] [&_*]:text-[var(--color-text-disabled)]'
      : 'cursor-pointer',
    className,
  );
  const state = { 'data-selected': selected ? '' : undefined, 'data-unread': isUnread ? '' : undefined };

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchor } = rest as Omit<RowAsLink, keyof Shared | 'className'>;
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={disabled ? undefined : safeHref(href)}
        aria-current={selected ? 'page' : undefined}
        aria-disabled={disabled || undefined}
        className={classes}
        {...state}
        {...anchor}
      >
        {body}
      </a>
    );
  }
  if ('role' in rest && rest.role === 'option') {
    const option = rest as Omit<RowAsOption, keyof Shared | 'className'>;
    return (
      <div
        ref={ref as React.Ref<HTMLDivElement>}
        aria-selected={selected}
        aria-disabled={disabled || undefined}
        className={classes}
        {...state}
        {...option}
      >
        {body}
      </div>
    );
  }
  const button = rest as Omit<RowAsButton, keyof Shared | 'className'>;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      disabled={disabled}
      aria-current={selected ? 'true' : undefined}
      className={classes}
      {...state}
      {...button}
    >
      {body}
    </button>
  );
});
ListRow.displayName = 'ListRow';
