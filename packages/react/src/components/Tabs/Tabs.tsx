'use client';

import * as React from 'react';
import * as RadixTabs from '@radix-ui/react-tabs';
import { cn } from '../../utils/cn.js';
import type { Size } from '../../utils/control.js';
import { useMergedRefs } from '../../hooks/useMergedRefs.js';
import { useSlidingIndicator } from '../../hooks/useSlidingIndicator.js';

const Root = React.forwardRef<HTMLDivElement, RadixTabs.TabsProps>(
  ({ className, ...props }, ref) => (
    <RadixTabs.Root ref={ref} className={cn('flex flex-col gap-3 data-[orientation=vertical]:flex-row', className)} {...props} />
  ),
);
Root.displayName = 'Tabs.Root';

// Which List variant the triggers sit in (pill triggers sit above the thumb).
const VariantContext = React.createContext<'line' | 'pill'>('line');
const SizeContext = React.createContext<Size>('md');

// Pill triggers sit on the shared control scale.
const triggerSize: Record<Size, string> = {
  sm: 'h-control-sm px-3 text-label-md',
  md: 'h-control-md px-4 text-label-lg',
  lg: 'h-control-lg px-5 text-label-lg',
};
// 13.2 (Calm polish): line triggers are taller and tighter; md is 44px with 10px sides.
const lineTriggerSize: Record<Size, string> = {
  sm: 'h-control-sm px-2 text-label-md',
  md: 'h-11 px-2.5 text-label-lg',
  lg: 'h-control-lg px-3 text-label-lg',
};

export interface TabsListProps extends RadixTabs.TabsListProps {
  /** `line` (default): underline. `pill`: a raised thumb slides behind the active tab. */
  variant?: 'line' | 'pill';
  /** 10.4: trigger height on the shared control scale. Default `md`. */
  size?: Size;
}

const List = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, children, variant = 'line', size = 'md', ...props }, forwardedRef) => {
    const ref = React.useRef<HTMLDivElement>(null);
    useSlidingIndicator(ref, '[data-state="active"]');
    useOverflow(ref);
    const pill = variant === 'pill';
    return (
      <VariantContext.Provider value={variant}>
      <SizeContext.Provider value={size}>
        <RadixTabs.List
          ref={useMergedRefs(ref, forwardedRef)}
          data-variant={variant}
          className={cn(
            // nx-scroll-fade: edge fades while more tabs hide past an edge (@nexub/themes core).
            'nx-scroll-fade group/tabs relative flex w-full items-stretch justify-start overflow-x-auto',
            // Vertical: a column with the rule on the inline-end side.
            'data-[orientation=vertical]:w-auto data-[orientation=vertical]:shrink-0 data-[orientation=vertical]:flex-col',
            'data-[orientation=vertical]:overflow-x-visible data-[orientation=vertical]:overflow-y-auto',
            pill
              ? 'w-fit max-w-full rounded-[var(--shape-pill,var(--shape-control))] bg-[var(--color-surface-container-high)] p-0.5'
              : cn(
                  // 13.2: the 1px rule is an inset shadow, so the active underline (in the list's
                  // padding box, which overflow clips to) paints over it. Forced colours drop
                  // shadows, so there it is a real border again.
                  'shadow-[inset_0_-1px_0_var(--color-outline-variant)] forced-colors:border-b',
                  'data-[orientation=vertical]:shadow-none data-[orientation=vertical]:forced-colors:border-b-0 data-[orientation=vertical]:border-e data-[orientation=vertical]:border-[var(--color-outline-variant)]',
                ),
            className,
          )}
          {...props}
        >
          {children}
          {pill ? (
            /* The thumb (as SegmentedControl): one raised surface behind the active tab, either orientation. */
            <span
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute left-0 top-0 rounded-[var(--shape-pill,var(--shape-control))]',
                'bg-[var(--color-surface-container-lowest)] shadow-elevation-1',
                'h-[var(--nx-ind-h,0px)] w-[var(--nx-ind-w,0px)] translate-x-[var(--nx-ind-x,0px)] translate-y-[var(--nx-ind-y,0px)] opacity-[var(--nx-ind-o,0)]',
                '[[data-nx-indicator=ready]>&]:transition-[transform,width,height] [[data-nx-indicator=ready]>&]:duration-spatial-default [[data-nx-indicator=ready]>&]:ease-spatial-default',
              )}
            />
          ) : (
            /* The indicator: a 2px on-surface bar that slides under (or beside) the active tab, over the rule. */
            <span
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute bottom-0 left-0 h-0.5 bg-[var(--tabs-indicator,var(--color-on-surface))]',
                'w-[var(--nx-ind-w,0px)] translate-x-[var(--nx-ind-x,0px)] opacity-[var(--nx-ind-o,0)]',
                'group-data-[orientation=vertical]/tabs:top-0 group-data-[orientation=vertical]/tabs:bottom-auto group-data-[orientation=vertical]/tabs:left-auto group-data-[orientation=vertical]/tabs:end-0',
                'group-data-[orientation=vertical]/tabs:h-[var(--nx-ind-h,0px)] group-data-[orientation=vertical]/tabs:w-[0.1875rem] group-data-[orientation=vertical]/tabs:rounded-none group-data-[orientation=vertical]/tabs:rounded-s-full',
                'group-data-[orientation=vertical]/tabs:translate-x-0 group-data-[orientation=vertical]/tabs:translate-y-[var(--nx-ind-y,0px)]',
                '[[data-nx-indicator=ready]>&]:transition-[transform,width,height] [[data-nx-indicator=ready]>&]:duration-spatial-default [[data-nx-indicator=ready]>&]:ease-spatial-default',
              )}
            />
          )}
        </RadixTabs.List>
      </SizeContext.Provider>
      </VariantContext.Provider>
    );
  },
);
List.displayName = 'Tabs.List';

/**
 * Overflowing lists: data-nx-overflow="start end" names the edges that hide
 * tabs (the CSS fades them), and a newly active tab scrolls into view inside
 * the list only, never scrolling the page.
 */
function useOverflow(ref: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const sync = () => {
      const v = root.dataset.orientation === 'vertical';
      // abs(): scrollLeft is negative in RTL.
      const pos = Math.abs(v ? root.scrollTop : root.scrollLeft);
      const max = v ? root.scrollHeight - root.clientHeight : root.scrollWidth - root.clientWidth;
      const edges = [pos > 1 && 'start', pos < max - 1 && 'end'].filter(Boolean).join(' ');
      if (edges) root.dataset.nxOverflow = edges;
      else delete root.dataset.nxOverflow;
    };
    const reveal = (records: MutationRecord[]) => {
      const tab = records.map((r) => r.target as HTMLElement).find((t) => t.getAttribute('role') === 'tab' && t.dataset.state === 'active');
      if (!tab) return;
      // Nearest edge, both axes, from rects (RTL-safe).
      const r = root.getBoundingClientRect();
      const t = tab.getBoundingClientRect();
      const left = t.left < r.left ? t.left - r.left : t.right > r.right ? t.right - r.right : 0;
      const top = t.top < r.top ? t.top - r.top : t.bottom > r.bottom ? t.bottom - r.bottom : 0;
      if (!left && !top) return;
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      root.scrollBy?.({ left, top, behavior: reduce ? 'auto' : 'smooth' });
    };
    sync();
    root.addEventListener('scroll', sync, { passive: true });
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(sync);
    ro?.observe(root);
    const mo = new MutationObserver(reveal);
    mo.observe(root, { subtree: true, attributes: true, attributeFilter: ['data-state'] });
    return () => {
      root.removeEventListener('scroll', sync);
      ro?.disconnect();
      mo.disconnect();
    };
  }, [ref]);
}

export interface TabsTriggerProps extends RadixTabs.TabsTriggerProps {
  /**
   * 13.2: a number after the label ("Board 6"), 12px and muted. Read as part of the tab's name.
   * @default undefined
   */
  count?: React.ReactNode;
}

const Trigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, count, children, asChild, ...props }, ref) => {
    const pill = React.useContext(VariantContext) === 'pill';
    const size = React.useContext(SizeContext);
    const hasCount = count != null && count !== false && !asChild;
    // Line tabs go 650 when active; a plain-text label reserves its bold width (an invisible
    // bold copy in ::after) so the row does not shift.
    const label =
      !pill && !asChild && typeof children === 'string' ? (
        <span
          data-nx-label={children}
          className="inline-flex flex-col after:invisible after:h-0 after:overflow-hidden after:font-[650] after:content-[attr(data-nx-label)] after:select-none"
        >
          {children}
        </span>
      ) : (
        children
      );
    return (
      <RadixTabs.Trigger
        ref={ref}
        className={cn(
          // State layer for hover/press; focus = the global ring.
          'nx-state-layer relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap select-none',
          pill ? triggerSize[size] : lineTriggerSize[size],
          'group-data-[orientation=vertical]/tabs:justify-start',
          'text-[var(--tabs-fg,var(--color-on-surface-variant))] transition-colors duration-effects-fast ease-effects-fast',
          pill
            ? 'z-10 rounded-[var(--shape-pill,var(--shape-control))] hover:text-[var(--color-on-surface)] data-[state=active]:text-[var(--color-on-surface)]'
            : cn(
                'rounded-t-[var(--shape-field)] font-medium data-[state=active]:font-[650] data-[state=active]:text-[var(--tabs-active-fg,var(--color-on-surface))]',
                'group-data-[orientation=vertical]/tabs:rounded-none group-data-[orientation=vertical]/tabs:rounded-s-[var(--shape-field)]',
              ),
          'disabled:pointer-events-none disabled:text-[var(--color-text-disabled)]',
          className,
        )}
        asChild={asChild}
        {...props}
      >
        {label}
        {/* A space for the accessible name ("Board 6"); flex layout drops it visually. */}
        {hasCount && ' '}
        {hasCount && (
          <span data-nx="tab-count" className="text-label-sm font-medium tabular-nums text-[var(--color-on-surface-muted)]">
            {count}
          </span>
        )}
      </RadixTabs.Trigger>
    );
  },
);
Trigger.displayName = 'Tabs.Trigger';

const Content = React.forwardRef<HTMLDivElement, RadixTabs.TabsContentProps>(
  ({ className, ...props }, ref) => (
    <RadixTabs.Content
      ref={ref}
      className={cn(
        // Crossfade in on the effects spring (@starting-style, @nexub/themes/base).
        'nx-tab-panel',
        className,
        // Radix hides inactive panels with the `hidden` attribute, which any
        // display class (`flex`, `md:grid`…) overrides. !important always wins.
        'data-[state=inactive]:!hidden',
      )}
      {...props}
    />
  ),
);
Content.displayName = 'Tabs.Content';

export const Tabs = { Root, List, Trigger, Content };
