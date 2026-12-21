'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn.js';
import { useNexubMessages } from '../NexubProvider/NexubProvider.js';
import { avatarVariants } from '../Avatar/Avatar.js';
import type { AvatarProps } from '../Avatar/Avatar.js';

export const avatarGroupVariants = cva('flex items-center', {
  variants: {
    spacing: {
      sm: '[&>*:not(:first-child)]:-ms-3',
      md: '[&>*:not(:first-child)]:-ms-2',
      lg: '[&>*:not(:first-child)]:-ms-1',
    },
  },
  defaultVariants: {
    spacing: 'md',
  },
});

// 13.2: a 2px ring in --color-card around each avatar (was --color-surface), so overlaps read on cards
// and the AppShell.Content page panel.
const AVATAR_RING = 'ring-2 ring-[var(--color-card)] rounded-full inline-flex';

export interface AvatarGroupProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarGroupVariants> {
  max?: number;
  size?: AvatarProps['size'];
  children: React.ReactNode;
}

export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ className, max, size = 'md', spacing, children, ...props }, ref) => {
    const messages = useNexubMessages();
    const items = React.Children.toArray(children);
    const visibleItems = max !== undefined ? items.slice(0, max) : items;
    const overflowCount =
      max !== undefined && items.length > max ? items.length - max : 0;

    return (
      <div
        ref={ref}
        className={cn(avatarGroupVariants({ spacing }), className)}
        role="group"
        {...props}
      >
        {visibleItems.map((child, index) => {
          if (!React.isValidElement(child)) return child;
          // Inject size into each Avatar child
          const childWithSize = React.cloneElement(
            child as React.ReactElement<{ size?: AvatarProps['size'] }>,
            { size },
          );
          return (
            <span
              key={child.key ?? index}
              className={AVATAR_RING}
            >
              {childWithSize}
            </span>
          );
        })}
        {overflowCount > 0 && (
          <span className={AVATAR_RING}>
            <span
              className={cn(avatarVariants({ size }), 'font-medium tabular-nums')}
              role="img"
              aria-label={messages.moreCount(overflowCount)}
            >
              <span aria-hidden="true">+{overflowCount}</span>
            </span>
          </span>
        )}
      </div>
    );
  },
);

AvatarGroup.displayName = 'AvatarGroup';
