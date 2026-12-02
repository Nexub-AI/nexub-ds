'use client';

import * as React from 'react';
import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';
import { Check, ChevronRight } from '@nexub/icons';
import { cn } from '../../utils/cn.js';
import { COLLISION_PADDING, type SheetProp } from '../../utils/popper.js';
import { floatingSurface, menuContent, menuItem, menuItemFg, menuSurface, menuLabel, menuSeparator } from '../../utils/surface.js';

const Root = RadixDropdownMenu.Root;
const Trigger = RadixDropdownMenu.Trigger;
const Group = RadixDropdownMenu.Group;
const RadioGroup = RadixDropdownMenu.RadioGroup;
const Sub = RadixDropdownMenu.Sub;

/** True while rendering inside `DropdownMenu.Portal`, so `Content` does not portal a second time. */
const InPortalContext = React.createContext(false);

/** Renders the menu in a portal. Since 12.9 `Content` portals by itself, so this wrapper is
 *  optional; it still works, and `Content` inside it does not portal a second time. */
function Portal(props: RadixDropdownMenu.DropdownMenuPortalProps) {
  return (
    <InPortalContext.Provider value>
      <RadixDropdownMenu.Portal {...props} />
    </InPortalContext.Provider>
  );
}
Portal.displayName = 'DropdownMenu.Portal';

export interface DropdownMenuContentProps extends RadixDropdownMenu.DropdownMenuContentProps {
  /** `true`: bottom sheet. `'auto'`: bottom sheet below the `md` breakpoint, a popover above. @default 'auto' (pass `sheet={false}` to keep a popover on small screens) */
  sheet?: SheetProp;
  /**
   * 12.9: portals by default; was in place before 12.9. `true` renders the menu in a portal
   * (at the end of `document.body`, or in `container`), so an `overflow` box around the trigger,
   * such as a table's scroll area, no longer clips it. `false` renders it in place, next to the
   * trigger (the old behaviour). Inside `DropdownMenu.Portal` it never portals twice.
   * A portalled menu leaves a scoped theme wrapper (`data-theme` or `data-product` on a block) and
   * takes the page's theme, like `Select`; pass `container` or `portal={false}` to keep the scope.
   * @default true
   */
  portal?: boolean;
  /** 12.9: the element the portal renders into (with `portal`). @default document.body */
  container?: HTMLElement | null;
}

const Content = React.forwardRef<HTMLDivElement, DropdownMenuContentProps>(
  function DropdownMenuContent({ className, sideOffset = 4, collisionPadding = COLLISION_PADDING, sheet = 'auto', portal = true, container, ...props }, ref) {
    const inPortal = React.useContext(InPortalContext);
    const content = (
      <RadixDropdownMenu.Content
        ref={ref}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        data-nx-sheet={sheet || undefined}
        className={cn(
          'z-[var(--z-popover)] min-w-48 outline-none',
          'max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-y-auto',
          floatingSurface, menuSurface,
          menuContent,
          'nx-motion nx-pop origin-[var(--radix-dropdown-menu-content-transform-origin)]',
          className,
        )}
        {...props}
      />
    );
    // The provider sits outside Radix's Portal (its child must be the content element itself)
    // and resets the flag for a menu nested inside this one's items.
    return (
      <InPortalContext.Provider value={false}>
        {!portal || inPortal ? content : (
          <RadixDropdownMenu.Portal container={container} forceMount={props.forceMount}>
            {content}
          </RadixDropdownMenu.Portal>
        )}
      </InPortalContext.Provider>
    );
  },
);
Content.displayName = 'DropdownMenu.Content';

const itemBaseClasses = cn(
  menuItem, menuItemFg,
);

const Item = React.forwardRef<HTMLDivElement, RadixDropdownMenu.DropdownMenuItemProps>(
  function DropdownMenuItem({ className, ...props }, ref) {
    return (
      <RadixDropdownMenu.Item
        ref={ref}
        className={cn(itemBaseClasses, className)}
        {...props}
      />
    );
  },
);
Item.displayName = 'DropdownMenu.Item';

const Label = React.forwardRef<HTMLDivElement, RadixDropdownMenu.DropdownMenuLabelProps>(
  function DropdownMenuLabel({ className, ...props }, ref) {
    return (
      <RadixDropdownMenu.Label
        ref={ref}
        className={cn(
          menuLabel,
          className,
        )}
        {...props}
      />
    );
  },
);
Label.displayName = 'DropdownMenu.Label';

const Separator = React.forwardRef<HTMLDivElement, RadixDropdownMenu.DropdownMenuSeparatorProps>(
  function DropdownMenuSeparator({ className, ...props }, ref) {
    return (
      <RadixDropdownMenu.Separator
        ref={ref}
        className={cn(menuSeparator, className)}
        {...props}
      />
    );
  },
);
Separator.displayName = 'DropdownMenu.Separator';

export interface DropdownMenuIndicatorProps {
  /**
   * 12.2: where the selected mark sits. `'start'` (the default, unchanged) reserves a leading
   * slot for it. `'end'` draws a tick at the inline end (mirrors in RTL) and drops the leading
   * slot, so a leading icon sits flush at the start, e.g. a Light / Dark / System theme menu.
   * @default 'start'
   */
  indicator?: 'start' | 'end';
}

/** The tick at the inline end, after the label. */
function EndIndicator() {
  return (
    <span data-nx-indicator="end" className="ms-auto flex h-4 w-4 shrink-0 items-center justify-center">
      <RadixDropdownMenu.ItemIndicator>
        <Check className="h-4 w-4" />
      </RadixDropdownMenu.ItemIndicator>
    </span>
  );
}

export interface DropdownMenuCheckboxItemProps
  extends RadixDropdownMenu.DropdownMenuCheckboxItemProps, DropdownMenuIndicatorProps {}

const CheckboxItem = React.forwardRef<HTMLDivElement, DropdownMenuCheckboxItemProps>(
  function DropdownMenuCheckboxItem({ className, children, checked, indicator = 'start', ...props }, ref) {
    const end = indicator === 'end';
    return (
      <RadixDropdownMenu.CheckboxItem
        ref={ref}
        className={cn(itemBaseClasses, !end && 'ps-8', className)}
        checked={checked}
        {...props}
      >
        {!end && (
          <span data-nx-indicator="start" className="absolute start-2 flex h-4 w-4 items-center justify-center">
            <RadixDropdownMenu.ItemIndicator>
              <Check className="h-4 w-4" />
            </RadixDropdownMenu.ItemIndicator>
          </span>
        )}
        {children}
        {end && <EndIndicator />}
      </RadixDropdownMenu.CheckboxItem>
    );
  },
);
CheckboxItem.displayName = 'DropdownMenu.CheckboxItem';

export interface DropdownMenuRadioItemProps
  extends RadixDropdownMenu.DropdownMenuRadioItemProps, DropdownMenuIndicatorProps {}

const RadioItem = React.forwardRef<HTMLDivElement, DropdownMenuRadioItemProps>(
  function DropdownMenuRadioItem({ className, children, indicator = 'start', ...props }, ref) {
    const end = indicator === 'end';
    return (
      <RadixDropdownMenu.RadioItem
        ref={ref}
        className={cn(itemBaseClasses, !end && 'ps-8', className)}
        {...props}
      >
        {!end && (
          <span data-nx-indicator="start" className="absolute start-2 flex h-4 w-4 items-center justify-center">
            <RadixDropdownMenu.ItemIndicator>
              <svg className="h-2 w-2 fill-current" viewBox="0 0 8 8" aria-hidden="true">
                <circle cx="4" cy="4" r="4" />
              </svg>
            </RadixDropdownMenu.ItemIndicator>
          </span>
        )}
        {children}
        {end && <EndIndicator />}
      </RadixDropdownMenu.RadioItem>
    );
  },
);
RadioItem.displayName = 'DropdownMenu.RadioItem';

const SubTrigger = React.forwardRef<
  HTMLDivElement,
  RadixDropdownMenu.DropdownMenuSubTriggerProps
>(function DropdownMenuSubTrigger({ className, children, ...props }, ref) {
  return (
    <RadixDropdownMenu.SubTrigger
      ref={ref}
      className={cn(
        itemBaseClasses,
        'data-[state=open]:bg-[color-mix(in_srgb,var(--color-on-surface)_8%,transparent)]',
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRight className="ms-auto h-4 w-4 rtl:-scale-x-100" />
    </RadixDropdownMenu.SubTrigger>
  );
});
SubTrigger.displayName = 'DropdownMenu.SubTrigger';

const SubContent = React.forwardRef<
  HTMLDivElement,
  RadixDropdownMenu.DropdownMenuSubContentProps
>(function DropdownMenuSubContent({ className, collisionPadding = COLLISION_PADDING, ...props }, ref) {
  return (
    <RadixDropdownMenu.SubContent
      ref={ref}
      collisionPadding={collisionPadding}
      className={cn(
        'z-[var(--z-popover)] min-w-48 outline-none',
        'max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-y-auto',
        floatingSurface, menuSurface,
        menuContent,
        'nx-motion nx-pop origin-[var(--radix-dropdown-menu-content-transform-origin)]',
        className,
      )}
      {...props}
    />
  );
});
SubContent.displayName = 'DropdownMenu.SubContent';

export const DropdownMenu = {
  Root,
  Trigger,
  Portal,
  Content,
  Item,
  Group,
  Label,
  Separator,
  CheckboxItem,
  RadioGroup,
  RadioItem,
  Sub,
  SubTrigger,
  SubContent,
};
