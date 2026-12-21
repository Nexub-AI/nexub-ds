import * as React from 'react';
import { cn } from '../../utils/cn.js';
import { AppShellNavDrawer, AppShellNavProvider, AppShellNavTrigger } from './AppShellNav.js';

export interface AppShellRootProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 10.6: the mobile navigation drawer (see `AppShell.Sidebar`'s `drawerBelow`), controlled. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const Root = React.forwardRef<HTMLDivElement, AppShellRootProps>(
  ({ className, open, onOpenChange, children, ...props }, ref) => {
    // Handed on as one object: this module stays a server component.
    const nav = { open, onOpenChange };
    return (
      <div
        ref={ref}
        className={cn('grid h-screen grid-rows-[auto_1fr] overflow-hidden', className)}
        {...props}
      >
        <AppShellNavProvider {...nav}>{children}</AppShellNavProvider>
      </div>
    );
  },
);
Root.displayName = 'AppShell.Root';

const Header = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('col-span-full row-start-1', className)} {...props} />
  ),
);
Header.displayName = 'AppShell.Header';

const Body = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex overflow-hidden row-start-2', className)} {...props} />
  ),
);
Body.displayName = 'AppShell.Body';

const hideBelow = { sm: 'max-sm:hidden', md: 'max-md:hidden', lg: 'max-lg:hidden' };

export interface AppShellSidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * 10.6: below this breakpoint the slot leaves the layout and its children open in a left
   * Sheet instead, from `AppShell.NavTrigger`. A link clicked inside closes it.
   */
  drawerBelow?: 'sm' | 'md' | 'lg';
  /** Accessible name of that drawer. @default messages.mainNavigation */
  drawerLabel?: string;
}

const SidebarSlot = React.forwardRef<HTMLDivElement, AppShellSidebarProps>(
  ({ className, drawerBelow, drawerLabel, children, ...props }, ref) => (
    <>
      <div ref={ref} className={cn('shrink-0 overflow-y-auto', drawerBelow && hideBelow[drawerBelow], className)} {...props}>
        {children}
      </div>
      {drawerBelow && (
        <AppShellNavDrawer below={drawerBelow} label={drawerLabel}>
          {children}
        </AppShellNavDrawer>
      )}
    </>
  ),
);
SidebarSlot.displayName = 'AppShell.Sidebar';

const Main = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <main
      ref={ref}
      className={cn(
        'relative flex-1 overflow-y-auto p-6',
        // 13.2: holding an AppShell.Content panel, the main area is a 16px frame around it.
        'has-[>[data-nx=app-shell-content]]:flex has-[>[data-nx=app-shell-content]]:flex-col has-[>[data-nx=app-shell-content]]:p-4',
        className,
      )}
      {...props}
    />
  ),
);
Main.displayName = 'AppShell.Main';

export interface AppShellContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The page header, usually a `PageHeader`. Rendered first. */
  header?: React.ReactNode;
  /** A row under the header for search, filter chips, sort or a view switch. Wraps. */
  toolbar?: React.ReactNode;
}

/**
 * 13.2: the page panel. One `--color-card` panel on the `--color-ground`, holding the whole page
 * (header, toolbar, sections), instead of a PageHeader on the ground and one Card per section.
 * Put it directly inside `AppShell.Main`, which then frames it by 16px. It scrolls inside.
 * 32px side padding (16px below 640px); wrap full-width content in `AppShell.Bleed` (or give a
 * direct child `data-bleed`) to reach the panel's edges, e.g. a `Table bleed`.
 */
const Content = React.forwardRef<HTMLDivElement, AppShellContentProps>(
  ({ className, header, toolbar, children, ...props }, ref) => (
    <div
      ref={ref}
      data-nx="app-shell-content"
      className={cn(
        'flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto',
        'rounded-[1.25rem] border border-[color:var(--color-card-edge)] bg-[var(--color-card)] text-[var(--color-on-surface)]',
        'px-8 pt-7 pb-8 max-sm:px-4',
        '[&>[data-bleed]]:-mx-8 max-sm:[&>[data-bleed]]:-mx-4',
        className,
      )}
      {...props}
    >
      {header}
      {toolbar && <div className="flex flex-wrap items-center gap-3">{toolbar}</div>}
      {children}
    </div>
  ),
);
Content.displayName = 'AppShell.Content';

/** 13.2: a full-width section inside `AppShell.Content`: cancels the panel's side padding. */
const Bleed = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-bleed="" className={cn('min-w-0', className)} {...props} />
  ),
);
Bleed.displayName = 'AppShell.Bleed';

export { Content as AppShellContent, Bleed as AppShellBleed };

export const AppShell = { Root, Header, Body, Sidebar: SidebarSlot, Main, Content, Bleed, NavTrigger: AppShellNavTrigger };
