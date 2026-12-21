'use client';

import * as React from 'react';
import * as RadixToggleGroup from '@radix-ui/react-toggle-group';
import { cn } from '../../utils/cn.js';
import type { Size } from '../../utils/control.js';
import { useMergedRefs } from '../../hooks/useMergedRefs.js';
import { useSlidingIndicator } from '../../hooks/useSlidingIndicator.js';

export interface SegmentedControlProps extends Omit<RadixToggleGroup.ToggleGroupSingleProps, 'type'> {
  size?: Size;
}

export interface SegmentedControlItemProps extends RadixToggleGroup.ToggleGroupItemProps {
  /** 13.1: a number after the label, e.g. how many rows the segment holds. Tabular and muted. */
  count?: number;
  /** 13.1: `attention` shows `count` as a CountBadge (e.g. items that need action). At 0 it hides. @default 'default' */
  tone?: 'default' | 'attention';
  /**
   * 13.2: an icon before the label. With no children the item is icon-only (a square-ish
   * 32px pill at `md`); give it an `aria-label`.
   * @default undefined
   */
  icon?: React.ReactNode;
}

// 13.2 (Calm polish): a pill track with a 3px inset and 2px gaps; the items set the height
// (28px at md, so the track is 34px).
const trackSize = {
  sm: 'text-label-md',
  md: 'text-label-lg',
  lg: 'text-label-lg',
};
const itemSize = {
  sm: 'h-6 px-2.5',
  md: 'h-7 px-3',
  lg: 'h-8 px-4',
};
const iconOnlySize = {
  sm: 'h-6 w-7',
  md: 'h-7 w-8',
  lg: 'h-8 w-9',
};

const SegmentedControlContext = React.createContext<{ size: Size }>({ size: 'md' });

const Root = React.forwardRef<HTMLDivElement, SegmentedControlProps>(
  ({ className, size = 'md', children, ...props }, forwardedRef) => {
    const ref = React.useRef<HTMLDivElement>(null);
    useSlidingIndicator(ref, '[data-state="on"]');
    return (
      <SegmentedControlContext.Provider value={{ size }}>
        <RadixToggleGroup.Root
          ref={useMergedRefs(ref, forwardedRef)}
          type="single"
          className={cn(
            'relative inline-flex items-center gap-0.5 rounded-full bg-[var(--color-surface-container)] p-[0.1875rem]',
            trackSize[size],
            className,
          )}
          {...props}
        >
          {/* The thumb: one raised surface that slides to the selected item. */}
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-y-[0.1875rem] left-0 rounded-full',
              'bg-[var(--color-card)] shadow-elevation-1',
              'w-[var(--nx-ind-w,0px)] translate-x-[var(--nx-ind-x,0px)] opacity-[var(--nx-ind-o,0)]',
              '[[data-nx-indicator=ready]>&]:transition-[transform,width] [[data-nx-indicator=ready]>&]:duration-spatial-default [[data-nx-indicator=ready]>&]:ease-spatial-default',
            )}
          />
          {children}
        </RadixToggleGroup.Root>
      </SegmentedControlContext.Provider>
    );
  },
);
Root.displayName = 'SegmentedControl.Root';

const Item = React.forwardRef<HTMLButtonElement, SegmentedControlItemProps>(
  ({ className, count, tone = 'default', icon, children, ...props }, ref) => {
    const { size } = React.useContext(SegmentedControlContext);
    const iconOnly = icon != null && (children == null || children === false) && count == null;
    if (typeof process !== 'undefined' && process.env.NODE_ENV !== 'production' && iconOnly && !props['aria-label'] && !props['aria-labelledby']) {
      console.warn('SegmentedControl.Item: an icon-only item needs an aria-label.');
    }
    return (
      <RadixToggleGroup.Item
        ref={ref}
        className={cn(
          // gap: an icon next to the label needs no className.
          // nx-hit: a 44px hit area on coarse pointers (the item is 28px tall at md).
          'nx-hit relative z-10 inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full select-none',
          iconOnly ? iconOnlySize[size] : itemSize[size],
          'text-[var(--color-on-surface-variant)] transition-colors duration-effects-fast ease-effects-fast',
          'hover:text-[var(--color-on-surface)] data-[state=on]:text-[var(--color-on-surface)]',
          'disabled:pointer-events-none disabled:text-[var(--color-text-disabled)]',
          className,
        )}
        {...props}
      >
        {icon != null && (
          <span aria-hidden="true" className="inline-flex shrink-0">
            {icon}
          </span>
        )}
        {children}
        {/* A space for the accessible name ("Open 12"); flex layout drops it visually. */}
        {count != null && ' '}
        {count != null &&
          (tone === 'attention' ? (
            // The CountBadge pill (same classes), read as part of the label ("Review 3"), not "3 unread".
            // Inline rather than <CountBadge>, which would pull the provider messages into this entry.
            count > 0 && (
              <span
                data-nx="count-badge"
                className="inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] px-1.5 text-[0.6875rem] font-bold leading-none tabular-nums text-[var(--color-on-primary)]"
              >
                {count > 99 ? '99+' : count}
              </span>
            )
          ) : (
            <span data-nx="segment-count" className="tabular-nums text-[var(--color-on-surface-muted)]">
              {count}
            </span>
          ))}
      </RadixToggleGroup.Item>
    );
  },
);
Item.displayName = 'SegmentedControl.Item';

export const SegmentedControl = { Root, Item };
