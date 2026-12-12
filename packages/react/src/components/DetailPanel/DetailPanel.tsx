'use client';

import * as React from 'react';
import { X } from '@nexub/icons';
import { cn } from '../../utils/cn.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { IconButton } from '../IconButton/IconButton.js';
import { useNexubMessages } from '../NexubProvider/NexubProvider.js';

/** 13.1: the width where DetailPanel shows a side panel (the `lg` breakpoint, 1024px), in rem so it follows zoom. */
export const DETAIL_PANEL_QUERY = '(min-width: 64rem)';

/**
 * 13.1: which DetailPanel layout is active. `split` (≥ 1024px): the list with a side panel.
 * `page`: no panel, so the app shows the detail as its own page. `page` on the server and the
 * first render, then the real value.
 */
export function useDetailPanelMode(): 'split' | 'page' {
  return useMediaQuery(DETAIL_PANEL_QUERY) ? 'split' : 'page';
}

export interface DetailPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Whether the panel is open (a row is selected). */
  open: boolean;
  /** Called by the close button and Escape. Clear the selection here. */
  onClose: () => void;
  /** The panel's heading, e.g. the selected order's number. */
  title: React.ReactNode;
  /** The panel's content (the detail of the selected row). */
  panel: React.ReactNode;
  /** Identifies what the panel shows (e.g. the selected row's id). When it changes while open,
   *  focus moves to the heading again and returns to the new row on close. */
  panelKey?: React.Key;
  /** Heading level of the title. @default 2 */
  headingLevel?: 2 | 3 | 4;
  /** Accessible name of the close button. @default the localised "Close" */
  closeLabel?: string;
  /** Called when the layout switches between `split` and `page` (see useDetailPanelMode). */
  onModeChange?: (mode: 'split' | 'page') => void;
  /** Extra classes for the panel. */
  panelClassName?: string;
  /** The list (children). */
  children: React.ReactNode;
}

/**
 * 13.1: a list with a side panel for the selected row. At ≥ 1024px the panel is 24–26rem wide,
 * sticky, with a heading and a close button: focus moves to the heading on open and back to the
 * row on close, and Escape closes it. Below 1024px it renders only the list; use
 * `useDetailPanelMode()` (or `onModeChange`) to show the detail as its own page there.
 */
export const DetailPanel = React.forwardRef<HTMLDivElement, DetailPanelProps>(
  (
    { open, onClose, title, panel, panelKey, headingLevel = 2, closeLabel, onModeChange, panelClassName, className, onKeyDown, children, ...props },
    ref,
  ) => {
    const mode = useDetailPanelMode();
    const messages = useNexubMessages();
    const shown = open && mode === 'split';
    const headingRef = React.useRef<HTMLHeadingElement>(null);
    const asideRef = React.useRef<HTMLElement>(null);
    const returnTo = React.useRef<HTMLElement | null>(null);
    const headingId = `${React.useId()}-title`;
    const Heading = `h${headingLevel}` as 'h2';

    const modeChange = React.useRef(onModeChange);
    React.useEffect(() => {
      modeChange.current = onModeChange;
    });
    React.useEffect(() => {
      modeChange.current?.(mode);
    }, [mode]);

    // Open (or a new row while open): remember where focus was (the row) and move it to the heading.
    React.useEffect(() => {
      if (!shown) return;
      const active = document.activeElement;
      if (active instanceof HTMLElement && active !== document.body && !asideRef.current?.contains(active)) returnTo.current = active;
      headingRef.current?.focus();
    }, [shown, panelKey]);

    // Close: back to the row, if it is still there.
    const wasShown = React.useRef(false);
    React.useEffect(() => {
      if (wasShown.current && !shown) {
        const target = returnTo.current;
        returnTo.current = null;
        if (target?.isConnected) target.focus();
      }
      wasShown.current = shown;
    }, [shown]);

    return (
      <div
        ref={ref}
        data-nx="detail-panel"
        data-mode={mode}
        data-state={shown ? 'open' : 'closed'}
        className={cn('grid items-start gap-4', shown && 'grid-cols-[minmax(0,1fr)_clamp(24rem,30vw,26rem)]', className)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (shown && e.key === 'Escape' && !e.defaultPrevented) {
            e.preventDefault();
            onClose();
          }
        }}
        {...props}
      >
        <div className="min-w-0">{children}</div>
        {shown && (
          <aside
            ref={asideRef}
            aria-labelledby={headingId}
            className={cn(
              'sticky top-[var(--detail-panel-top,1rem)] flex max-h-[calc(100dvh-2*var(--detail-panel-top,1rem))] flex-col overflow-hidden',
              'rounded-shape-container border border-[var(--color-card-edge)] bg-[var(--color-pane)] text-[var(--color-on-surface)] shadow-[var(--elevation-card)]',
              panelClassName,
            )}
          >
            <div className="flex shrink-0 items-start gap-2 px-5 pt-4 pb-2">
              <Heading
                ref={headingRef}
                id={headingId}
                tabIndex={-1}
                className="min-w-0 flex-1 text-title-lg font-semibold outline-none"
              >
                {title}
              </Heading>
              <IconButton label={closeLabel ?? messages.close} variant="ghost" size="sm" onClick={onClose} className="-me-2 shrink-0">
                <X size="sm" aria-hidden="true" />
              </IconButton>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">{panel}</div>
          </aside>
        )}
      </div>
    );
  },
);
DetailPanel.displayName = 'DetailPanel';
