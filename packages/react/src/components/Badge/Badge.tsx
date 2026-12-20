import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn.js';
import type { CategoryColor } from '@nexub/core';
import type { ToneValue } from '../Button/Button.js';

export const badgeVariants = cva(
  [
    // 13.2: a pill (--badge-radius still overrides), 6px between dot/icon and label.
    'inline-flex max-w-full items-center gap-1.5 rounded-[var(--badge-radius,9999px)] whitespace-nowrap select-none',
  ],
  {
    variants: {
      size: {
        // 13.2: the status pill, 24px, 12px semibold.
        sm: 'h-[var(--badge-h-sm,1.5rem)] px-[0.5625rem] text-label-sm font-semibold',
        md: 'h-[var(--badge-h-md,1.5rem)] px-2.5 text-label-md',
        lg: 'h-[var(--badge-h-lg,1.75rem)] px-3 text-label-lg',
      },
      /** `soft`: text on the status tint (neutral, info, success, warning, danger) or the product container. */
      variant: {
        solid: '',
        soft: '',
        outline: 'bg-transparent border',
      },
    },
    defaultVariants: {
      size: 'md',
      variant: 'solid',
    },
  },
);

// Role pairs: solid = role / on-role, soft = the 13.1 status tints (text on a tint:
// --color-{neutral,info,success,warning,error}-tint; products keep container / on-container),
// outline = role-coloured text and a half-strength role border. All pairs
// are WCAG AA by construction (see @nexub/tokens generate.test.mjs).
const toneClasses: Record<
  ToneValue,
  { solid: string; soft: string; outline: string }
> = {
  neutral: {
    solid: 'bg-[var(--color-inverse-surface)] text-[var(--color-inverse-on-surface)]',
    soft: 'bg-[var(--color-neutral-tint)] text-[var(--color-on-neutral-tint)]',
    outline: 'border-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)]',
  },
  info: {
    solid: 'bg-[var(--color-info)] text-[var(--color-on-info)]',
    soft: 'bg-[var(--color-info-tint)] text-[var(--color-on-info-tint)]',
    outline: 'border-[color-mix(in_srgb,var(--color-info)_50%,transparent)] text-[var(--color-info)]',
  },
  success: {
    solid: 'bg-[var(--color-success)] text-[var(--color-on-success)]',
    soft: 'bg-[var(--color-success-tint)] text-[var(--color-on-success-tint)]',
    outline: 'border-[color-mix(in_srgb,var(--color-success)_50%,transparent)] text-[var(--color-success)]',
  },
  warning: {
    solid: 'bg-[var(--color-warning)] text-[var(--color-on-warning)]',
    soft: 'bg-[var(--color-warning-tint)] text-[var(--color-on-warning-tint)]',
    outline: 'border-[color-mix(in_srgb,var(--color-warning)_50%,transparent)] text-[var(--color-warning)]',
  },
  danger: {
    solid: 'bg-[var(--color-error)] text-[var(--color-on-error)]',
    soft: 'bg-[var(--color-error-tint)] text-[var(--color-on-error-tint)]',
    outline: 'border-[color-mix(in_srgb,var(--color-error)_50%,transparent)] text-[var(--color-error)]',
  },
  leap: {
    solid: 'bg-[var(--color-leap)] text-[var(--color-on-leap)]',
    soft: 'bg-[var(--color-leap-container)] text-[var(--color-on-leap-container)]',
    outline: 'border-[color:light-dark(var(--color-palette-leap-80),var(--color-palette-leap-40))] text-[var(--color-leap)]',
  },
  bookub: {
    solid: 'bg-[var(--color-bookub)] text-[var(--color-on-bookub)]',
    soft: 'bg-[var(--color-bookub-container)] text-[var(--color-on-bookub-container)]',
    outline: 'border-[color:light-dark(var(--color-palette-bookub-80),var(--color-palette-bookub-40))] text-[var(--color-bookub)]',
  },
  payub: {
    solid: 'bg-[var(--color-payub)] text-[var(--color-on-payub)]',
    soft: 'bg-[var(--color-payub-container)] text-[var(--color-on-payub-container)]',
    outline: 'border-[color:light-dark(var(--color-palette-payub-80),var(--color-palette-payub-40))] text-[var(--color-payub)]',
  },
  founderub: {
    solid: 'bg-[var(--color-founderub)] text-[var(--color-on-founderub)]',
    soft: 'bg-[var(--color-founderub-container)] text-[var(--color-on-founderub-container)]',
    outline: 'border-[color:light-dark(var(--color-palette-founderub-80),var(--color-palette-founderub-40))] text-[var(--color-founderub)]',
  },
};

// The tone's role colour, for the status dot (neutral reads as outline, as on native).
const dotClasses: Record<ToneValue, string> = {
  neutral: 'bg-[var(--color-outline)]',
  info: 'bg-[var(--color-info)]',
  success: 'bg-[var(--color-success)]',
  warning: 'bg-[var(--color-warning)]',
  danger: 'bg-[var(--color-error)]',
  leap: 'bg-[var(--color-leap)]',
  bookub: 'bg-[var(--color-bookub)]',
  payub: 'bg-[var(--color-payub)]',
  founderub: 'bg-[var(--color-founderub)]',
};
// Category colours (10.3): data-category sets the three --nx-cat-* values (@nexub/themes core).
const categoryClasses = {
  solid: 'bg-[var(--nx-cat-container)] text-[var(--nx-on-cat-container)]',
  soft: 'bg-[var(--nx-cat-container)] text-[var(--nx-on-cat-container)]',
  outline: 'border-[color-mix(in_srgb,var(--nx-cat)_50%,transparent)] text-[var(--nx-cat)]',
} as const;
const dotSizes = { sm: 'size-1.5', md: 'size-2', lg: 'size-2.5' } as const;
// 13.2: the dot before a label is 6px in the label colour (currentColor) at every size.
const inlineDot = 'size-1.5 shrink-0 rounded-full bg-current';

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  tone?: ToneValue;
  /** 10.3: a category colour for tags and labels (e.g. one per project or team). Wins over `tone`.
   *  It carries no meaning by itself: status still uses `tone`. */
  category?: CategoryColor;
  leadingIcon?: React.ReactNode;
  /**
   * A status dot. Before the label when there is one (13.2: a 6px circle in the
   * label colour, aria-hidden); on its own (no children or count) it is just the
   * dot in the tone's colour: give it an `aria-label`, or it's decorative.
   * @default false
   */
  dot?: boolean;
  /** A number to show. Above `max` it reads "99+"; screen readers get the full number. */
  count?: number;
  /** @default 99 */
  max?: number;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, size, variant = 'solid', tone = 'neutral', category, leadingIcon, dot, count, max = 99, children, ...props }, ref) => {
    const resolvedVariant: 'solid' | 'soft' | 'outline' = variant ?? 'solid';
    const toneStyle = category ? categoryClasses[resolvedVariant] : toneClasses[tone][resolvedVariant];
    const dotSize = dotSizes[size ?? 'md'];

    if (dot && children == null && count == null) {
      const labelled = props['aria-label'] != null || props['aria-labelledby'] != null;
      return (
        <span
          ref={ref}
          role={labelled ? 'img' : undefined}
          aria-hidden={labelled ? undefined : true}
          className={cn('inline-block shrink-0 rounded-full', dotSize, dotClasses[tone], className)}
          {...props}
        />
      );
    }

    const capped = count != null && count > max;

    return (
      <span
        ref={ref}
        data-category={category}
        className={cn(badgeVariants({ size, variant: resolvedVariant }), toneStyle, className)}
        {...props}
      >
        {dot && (
          <span aria-hidden="true" data-badge-dot="" className={inlineDot} />
        )}
        {leadingIcon && (
          <span className="shrink-0 inline-flex items-center">{leadingIcon}</span>
        )}
        {/* A text label can shrink and end in an ellipsis instead of leaving its container (9.3). */}
        {typeof children === 'string' ? <span className="-mx-px min-w-0 truncate px-px">{children}</span> : children}
        {count != null && (
          <span className="tabular-nums">
            {/* Keyed on the count so the CSS tick replays on each change (server-safe, no state). */}
            <span key={count} aria-hidden={capped || undefined} className="nx-tick">
              {capped ? `${max}+` : count}
            </span>
            {capped && <span className="sr-only">{count}</span>}
          </span>
        )}
      </span>
    );
  },
);

Badge.displayName = 'Badge';
