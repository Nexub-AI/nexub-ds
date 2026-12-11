'use client';

import * as React from 'react';
import { cn } from '../../utils/cn.js';
import { useNexubMessages } from '../NexubProvider/NexubProvider.js';

export interface CountBadgeProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The count. Nothing renders at 0 (or below) unless `showZero`. */
  count: number;
  /** Above this, shows "99+". @default 99 */
  max?: number;
  /** Render at 0 too. @default false */
  showZero?: boolean;
  /**
   * Accessible text, read instead of the number, e.g. "3 unread messages".
   * @default the localised "{count} unread"
   */
  label?: string;
}

/**
 * 13.0: an unread count. A 20px pill, primary with on-primary text, 11px bold, "99+" above `max`.
 * Screen readers hear `label` (default "3 unread"), not the capped number.
 */
export const CountBadge = React.forwardRef<HTMLSpanElement, CountBadgeProps>(
  ({ count, max = 99, showZero = false, label, className, ...props }, ref) => {
    const messages = useNexubMessages();
    if (!Number.isFinite(count) || (count <= 0 && !showZero)) return null;
    const n = Math.max(0, Math.floor(count));
    const shown = n > max ? `${max}+` : String(n);
    return (
      <span
        ref={ref}
        data-nx="count-badge"
        className={cn(
          'inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1.5',
          'bg-[var(--color-primary)] text-[0.6875rem] font-bold leading-none tabular-nums text-[var(--color-on-primary)]',
          className,
        )}
        {...props}
      >
        <span aria-hidden="true">{shown}</span>
        <span className="sr-only">{label ?? messages.unreadNotifications(n)}</span>
      </span>
    );
  },
);
CountBadge.displayName = 'CountBadge';
