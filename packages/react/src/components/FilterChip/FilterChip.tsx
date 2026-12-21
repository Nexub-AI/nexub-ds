'use client';

import * as React from 'react';
import { cn } from '../../utils/cn.js';
import { useNexubMessages } from '../NexubProvider/NexubProvider.js';
import { disabledText, type Size } from '../../utils/control.js';

export interface FilterChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Selected: primary-container fill, semibold. @default false */
  selected?: boolean;
  /** `sm` 24px, `md` 32px, `lg` 40px. @default 'md' */
  size?: Size;
  count?: number;
  onRemove?: () => void;
  children: React.ReactNode;
}

// 13.2: md is 32px, 0 12px, 13px.
const chipSize: Record<Size, string> = {
  sm: 'h-6 px-2 text-label-sm',
  md: 'h-8 px-3 text-label-md',
  lg: 'h-10 px-4 text-label-lg',
};
// The toggle fills the chip (full height, out to the edges), so the whole chip
// is the hit target, not just the label's line box. Without a remove button it
// reaches the end edge too.
const toggleStart: Record<Size, string> = { sm: '-ms-2 ps-2', md: '-ms-3 ps-3', lg: '-ms-4 ps-4' };
const toggleEnd: Record<Size, string> = { sm: '-me-2 pe-2', md: '-me-3 pe-3', lg: '-me-4 pe-4' };

export const FilterChip = React.forwardRef<HTMLButtonElement, FilterChipProps>(
  ({ className, selected = false, size = 'md', count, onRemove, children, ...props }, ref) => {
    const messages = useNexubMessages();
    return (
      <span
        className={cn(
          // Matches Chip; hover/press come from the state layer.
          'nx-state-layer inline-flex items-center gap-1 rounded-full border select-none',
          // 10.5: selecting crossfades the fill, text and border.
          'transition-colors duration-effects-fast ease-effects-fast',
          chipSize[size],
          selected
            ? // The 1px border stays (transparent) so selecting doesn't change the size.
              'bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)] border-transparent font-semibold'
            : 'bg-transparent text-[var(--color-on-surface-variant)] border-[var(--color-outline-variant)] font-medium',
        )}
      >
        <button
          ref={ref}
          type="button"
          className={cn(
            'inline-flex items-center gap-1 self-stretch bg-transparent border-0 py-0 cursor-pointer rounded-full text-current',
            toggleStart[size],
            !onRemove && toggleEnd[size],
            disabledText,
            className,
          )}
          aria-pressed={selected}
          {...props}
        >
          {children}
          {count !== undefined && (
            <span
              className={cn(
                'inline-flex items-center justify-center rounded-full text-label-sm tabular-nums px-1.5 min-w-[1.25rem] h-5 transition-colors duration-effects-fast ease-effects-fast',
                selected
                  ? 'bg-[var(--color-on-primary-container)] text-[var(--color-primary-container)]'
                  : 'bg-[var(--color-surface-container-high)] text-[var(--color-on-surface-variant)]',
              )}
            >
              {count}
            </span>
          )}
        </button>
        {onRemove && (
          <button
            type="button"
            aria-label={messages.removeFilter}
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className={cn(
              // State layer for hover/press; focus = the global ring.
              'nx-state-layer inline-flex items-center justify-center rounded-full w-5 h-5 -me-1 text-current',
            )}
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 2L2 8M2 2l6 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </span>
    );
  },
);

FilterChip.displayName = 'FilterChip';
