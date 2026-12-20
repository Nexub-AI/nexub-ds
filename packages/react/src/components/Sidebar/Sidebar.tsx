'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { ChevronDown, Search as SearchIcon } from '@nexub/icons';
import { accentAttrs } from '@nexub/core';
import type { DivisionKey, ProductKey } from '@nexub/core';
import { cn } from '../../utils/cn.js';
import { useMergedRefs } from '../../hooks/useMergedRefs.js';
import { useSlidingIndicator } from '../../hooks/useSlidingIndicator.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useLocale, useNexubMessages } from '../NexubProvider/NexubProvider.js';
import { fieldFocusWithin } from '../../utils/control.js';
import { Kbd } from '../Kbd/Kbd.js';
// Loaded only once a sidebar is collapsed, so expanded sidebars don't pull Radix Tooltip in.
const LazyTooltip = React.lazy(() => import('../Tooltip/Tooltip.js').then((m) => ({ default: m.Tooltip })));

const CollapsedContext = React.createContext(false);

// Just under the sm / md / lg breakpoint tokens (640 / 768 / 1024px), in rem so they follow zoom.
const BELOW = { sm: '(max-width: 39.99rem)', md: '(max-width: 47.99rem)', lg: '(max-width: 63.99rem)' };

export interface SidebarRootProps extends React.HTMLAttributes<HTMLElement> {
  /** Icon rail. Controlled: when passed it always wins over `collapseBelow`. */
  collapsed?: boolean;
  /** 10.6: collapse to the icon rail below this breakpoint (when `collapsed` is not passed). */
  collapseBelow?: 'sm' | 'md' | 'lg';
  /** 10.3: the app or division this sidebar belongs to. Sets `data-product` / `data-division`,
   *  so the active item takes that accent (needs `@nexub/themes/products` or `/divisions`). */
  accent?: ProductKey | DivisionKey;
}

const Root = React.forwardRef<HTMLElement, SidebarRootProps>(
  ({ className, collapsed: collapsedProp, collapseBelow, accent, children, ...props }, forwardedRef) => {
    const auto = collapsedProp === undefined ? collapseBelow : undefined;
    const below = useMediaQuery(BELOW[auto ?? 'md']);
    const collapsed = collapsedProp ?? (auto !== undefined && below);
    const messages = useNexubMessages();
    const ref = React.useRef<HTMLElement>(null);
    // Drives the marker beside the active item (shown by the vivid layer only).
    useSlidingIndicator(ref, '[aria-current="page"]');
    return (
    <CollapsedContext.Provider value={collapsed}>
    <nav
      ref={useMergedRefs(ref, forwardedRef)}
      {...accentAttrs(accent)}
      aria-label={messages.sidebar}
      data-collapsed={collapsed}
      data-collapse-below={auto}
      className={cn(
        // 13.1: the sidebar sits on the page ground. 13.2: no gap between parts; each part
        // carries its own spacing, and the Footer pins itself to the bottom (mt-auto).
        'group/sidebar relative flex flex-col bg-[var(--color-ground)] transition-[width] duration-spatial-default ease-spatial-default motion-reduce:transition-none',
        // The media query is false on the server: CSS sets the rail width at the breakpoint, so
        // nothing jumps after hydration (labels follow once the query is read).
        // 13.2: the icon rail is 72px (4.5rem), room for a centred 40px icon button.
        'data-[collapse-below=sm]:max-sm:w-[4.5rem] data-[collapse-below=md]:max-md:w-[4.5rem] data-[collapse-below=lg]:max-lg:w-[4.5rem]',
        collapsed
          ? 'w-[4.5rem]'
          : 'w-[var(--size-nav-sidebar,240px)]',
        'h-full overflow-y-auto overflow-x-hidden',
        className,
      )}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          'nx-nav-marker pointer-events-none absolute start-0 top-2 w-1 rounded-e-full bg-[var(--color-spot,var(--color-primary))]',
          'h-[calc(var(--nx-ind-h,0px)-1rem)] translate-y-[var(--nx-ind-y,0px)] opacity-[var(--nx-ind-o,0)]',
          '[[data-nx-indicator=ready]>&]:transition-transform [[data-nx-indicator=ready]>&]:duration-spatial-default [[data-nx-indicator=ready]>&]:ease-spatial-default',
        )}
      />
    </nav>
    </CollapsedContext.Provider>
    );
  },
);
Root.displayName = 'Sidebar.Root';

export interface SidebarHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Trailing element next to the logo, e.g. a "Live" `<Badge>`. Moves under the logo when they don't fit. */
  status?: React.ReactNode;
}

/** Top of the sidebar: a logo (children) and an optional status. */
const Header = React.forwardRef<HTMLDivElement, SidebarHeaderProps>(
  ({ className, status, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        // Wraps instead of overlapping: the status drops to its own line when
        // the logo needs the width, and a logo wider than the sidebar truncates.
        'flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-[var(--color-outline-variant)] px-3 py-3 group-data-[collapsed=true]/sidebar:justify-center group-data-[collapsed=true]/sidebar:px-2',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 max-w-full items-center">{children}</div>
      {status && (
        <div className="flex shrink-0 items-center group-data-[collapsed=true]/sidebar:sr-only">{status}</div>
      )}
    </div>
  ),
);
Header.displayName = 'Sidebar.Header';

export type SidebarTopProps = React.HTMLAttributes<HTMLDivElement>;

/**
 * 13.2: the top slot, for the sidebar's main action (e.g. a "Create" button). 12px above and
 * below; when a `Sidebar.Search` follows, the search's own 10px is the space between them.
 */
const Top = React.forwardRef<HTMLDivElement, SidebarTopProps>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-nx-part="top"
    className={cn(
      'flex shrink-0 flex-col px-3 py-3 [&:has(+[data-nx-part=search])]:pb-0',
      'group-data-[collapsed=true]/sidebar:items-center',
      className,
    )}
    {...props}
  />
));
Top.displayName = 'Sidebar.Top';

export interface SidebarSearchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** 13.2: the shortcut hint at the inline end, shown as a `<kbd>`. `null` hides it.
   *  Display only: wire the key itself up in the app (e.g. to open a CommandPalette). @default '⌘K' */
  shortcut?: React.ReactNode;
  /** Class names for the outer slot (the spacing around the field). */
  slotClassName?: string;
  /** Class names for the field box around the input. */
  wrapperClassName?: string;
}

/**
 * 13.2: a 36px search field between the top slot and the groups (10px above, 14px below).
 * Takes every input prop (`value`, `onChange`, `onFocus`, `onClick`, `readOnly` to use it as a
 * command-palette trigger …). Its accessible name is `aria-label`, else the placeholder.
 * Hidden in the icon rail. A plain input in the filled field style (not `Input`), so the
 * Sidebar entry stays small.
 */
const Search = React.forwardRef<HTMLInputElement, SidebarSearchProps>(
  ({ shortcut = '⌘K', placeholder = 'Search', slotClassName, wrapperClassName, className, ...props }, ref) => (
    <div
      data-nx-part="search"
      className={cn('shrink-0 px-3 pb-3.5 pt-2.5 group-data-[collapsed=true]/sidebar:hidden', slotClassName)}
    >
      <div
        className={cn(
          'flex h-9 items-center gap-2 rounded-[0.625rem] border border-transparent px-3',
          'bg-[var(--field-filled-bg,var(--color-surface-container))] text-[var(--color-on-surface-variant)]',
          'transition-[border-color,box-shadow] duration-effects-fast ease-effects-fast',
          fieldFocusWithin,
          wrapperClassName,
        )}
      >
        <SearchIcon aria-hidden="true" className="size-[1.125rem] shrink-0" />
        <input
          ref={ref}
          type="search"
          placeholder={placeholder}
          aria-label={props['aria-labelledby'] ? undefined : placeholder}
          className={cn(
            'h-full min-w-0 flex-1 bg-transparent text-body-sm text-[var(--color-on-surface)] outline-none',
            'placeholder:text-[var(--color-on-surface-variant)] [&::-webkit-search-cancel-button]:hidden',
            className,
          )}
          {...props}
        />
        {shortcut != null && shortcut !== false ? <Kbd aria-hidden="true">{shortcut}</Kbd> : null}
      </div>
    </div>
  ),
);
Search.displayName = 'Sidebar.Search';

export interface SidebarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  /** 12.2: the label becomes a button that folds the group's items away. Needs `label`.
   *  In the icon rail (collapsed sidebar) the group stays open and the toggle is hidden. */
  collapsible?: boolean;
  /** 12.2: uncontrolled start state of a `collapsible` group. @default true */
  defaultOpen?: boolean;
  /** 12.2: controlled open state of a `collapsible` group. */
  open?: boolean;
  /** 12.2: called when a `collapsible` group is toggled. */
  onOpenChange?: (open: boolean) => void;
}

const Group = React.forwardRef<HTMLDivElement, SidebarGroupProps>(
  ({ className, label, collapsible, defaultOpen = true, open: openProp, onOpenChange, children, ...props }, ref) => {
    const [openState, setOpenState] = React.useState(defaultOpen);
    // The icon rail has no room for group labels: every group stays open there.
    const rail = React.useContext(CollapsedContext);
    const open = rail || (openProp ?? openState);
    // Clip only while closed or sliding, so the items' focus rings aren't cut off once open.
    const [settled, setSettled] = React.useState(true);
    const contentId = `${React.useId()}-items`;
    // 13.2: 12px/600 muted, sentence case, lined up with the items' icons.
    const labelClass = 'px-3 py-1 text-label-sm font-semibold text-[var(--color-on-surface-muted)]';
    const groupClass = 'flex flex-col gap-0.5 px-3 py-1';
    if (!collapsible || !label) {
      return (
        <div ref={ref} className={cn(groupClass, className)} {...props}>
          {label && <p className={labelClass}>{label}</p>}
          {children}
        </div>
      );
    }
    return (
      <div ref={ref} data-state={open ? 'open' : 'closed'} className={cn(groupClass, className)} {...props}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={() => {
            setSettled(false);
            setOpenState(!open);
            onOpenChange?.(!open);
          }}
          className={cn(
            'nx-state-layer flex min-h-8 w-full items-center gap-2 rounded-[0.625rem] text-start group-data-[collapsed=true]/sidebar:hidden',
            labelClass,
          )}
        >
          <span className="min-w-0 flex-1 truncate">{label}</span>
          <ChevronDown
            size="sm"
            aria-hidden="true"
            className={cn(
              'shrink-0 transition-transform duration-spatial-fast ease-spatial-fast motion-reduce:transition-none',
              !open && '-rotate-90 rtl:rotate-90',
            )}
          />
        </button>
        {/* Rows 1fr -> 0fr: the items slide shut, then leave the tab order and the a11y tree (inert). */}
        <div
          id={contentId}
          inert={!open}
          onTransitionEnd={(e) => e.target === e.currentTarget && setSettled(true)}
          className={cn(
            'grid transition-[grid-template-rows] duration-spatial-default ease-spatial-default motion-reduce:transition-none',
            open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
          )}
        >
          <div className={cn('flex min-h-0 flex-col gap-0.5', open ? !settled && 'overflow-hidden motion-reduce:overflow-visible' : 'overflow-hidden')}>
            {children}
          </div>
        </div>
      </div>
    );
  },
);
Group.displayName = 'Sidebar.Group';

export interface SidebarItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  icon?: React.ReactNode;
  active?: boolean;
  /** 13.1: `sub` is a second-level item under a top item: 32px, 13px, indented so its text
   *  lines up with the top item's label. Hidden in the icon rail. @default 'top' */
  level?: 'top' | 'sub';
  /** Render the child element (e.g. a router `<Link>`) instead of an `<a>`. */
  asChild?: boolean;
}

const Item = React.forwardRef<HTMLAnchorElement, SidebarItemProps>(
  ({ className, icon, active, level = 'top', asChild, children, ...props }, ref) => {
    const sub = level === 'sub';
    const child = asChild && React.isValidElement<{ children?: React.ReactNode }>(children) ? children : null;
    const label = child ? child.props.children : children;
    const { dir } = useLocale();
    const tip = React.useContext(CollapsedContext) && typeof label === 'string' ? label : undefined;
    const content = (
      <>
        {/* 13.2: icons are 18px. */}
        {icon && (
          <span className="flex size-[1.125rem] shrink-0 items-center justify-center [&>svg]:size-full" aria-hidden="true">
            {icon}
          </span>
        )}
        {/* Visually hidden (still announced) when the sidebar is collapsed. */}
        <span className="flex-1 truncate group-data-[collapsed=true]/sidebar:sr-only">{label}</span>
      </>
    );
    const itemProps = (title: string | undefined) => ({
      ref,
      'aria-current': active ? ('page' as const) : undefined,
      'data-nx': 'nav-item',
      'data-level': sub ? 'sub' : undefined,
      title,
      className: cn(
        'nx-state-layer relative flex items-center rounded-[0.625rem]',
        sub
          ? // Sub items: the text starts under the top item's label (12px pad + 18px icon + 12px gap). The rail hides them.
            'h-control-sm gap-2 ps-[2.625rem] pe-3 text-label-md group-data-[collapsed=true]/sidebar:hidden'
          : // 13.2: 36px. In the icon rail: a centred 40px icon button.
            'h-9 gap-3 px-3 text-label-lg group-data-[collapsed=true]/sidebar:size-10 group-data-[collapsed=true]/sidebar:self-center group-data-[collapsed=true]/sidebar:justify-center group-data-[collapsed=true]/sidebar:gap-0 group-data-[collapsed=true]/sidebar:px-0',
        active
          ? // 13.2: a quiet selected fill, on-surface text, semibold (vivid tints it via --nav-active-*).
            'bg-[var(--nav-active-bg,var(--color-selected))] font-semibold text-[var(--nav-active-fg,var(--color-on-surface))]'
          : 'text-[var(--color-on-surface-variant)]',
        className,
      ),
      ...props,
    });
    const item = (title: string | undefined) =>
      child ? (
        <Slot {...itemProps(title)}>{React.cloneElement(child, undefined, content)}</Slot>
      ) : (
        <a {...itemProps(title)}>{content}</a>
      );
    const title = typeof label === 'string' ? label : undefined;
    if (tip === undefined) return item(title);
    // Collapsed: the DS tooltip on the inline-end side replaces the native title (which
    // stays as the fallback until the tooltip has loaded).
    return (
      <React.Suspense fallback={item(title)}>
        <LazyTooltip label={tip} side={dir === 'rtl' ? 'left' : 'right'}>
          {item(undefined)}
        </LazyTooltip>
      </React.Suspense>
    );
  },
);
Item.displayName = 'Sidebar.Item';

const Separator = React.forwardRef<HTMLHRElement, React.HTMLAttributes<HTMLHRElement>>(
  ({ className, ...props }, ref) => (
    <hr
      ref={ref}
      className={cn('my-2 border-[var(--color-outline-variant)]', className)}
      {...props}
    />
  ),
);
Separator.displayName = 'Sidebar.Separator';

/**
 * Bottom of the sidebar: items such as Trash and Settings, or a version line. Pinned to the
 * bottom (mt-auto) and stays there while the items scroll above it.
 */
const Footer = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        // 13.2: lays items out like a Group (same 12px inset), so footer items line up with the rest.
        'sticky bottom-0 mt-auto flex shrink-0 flex-col gap-0.5 border-t border-[var(--color-outline-variant)] bg-[var(--color-ground)] px-3 py-2',
        className,
      )}
      {...props}
    />
  ),
);
Footer.displayName = 'Sidebar.Footer';

export const Sidebar = { Root, Header, Top, Search, Group, Item, Separator, Footer };
