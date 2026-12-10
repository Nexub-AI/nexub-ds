'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn.js';
import { safeHref } from '../../utils/safeHref.js';
import { glassSurfaceClass } from '../../utils/glass.js';
import { accentAttrs, type DivisionKey, type ProductKey } from '@nexub/core';
import type { ToneValue } from '../Button/Button.js';
import { usePointerSheen } from '../../hooks/usePointerSheen.js';

export const cardVariants = cva(
  // 13.0 Calm Depth: in-flow cards are surface-container-low on the surface. No border in light
  // (--color-edge is transparent there); dark gets a 1px --color-edge and a top highlight (CARD_HIGHLIGHT).
  // A CardLink inside stretches over the card; the card then carries its focus ring.
  'rounded-[var(--card-radius,var(--shape-container))] bg-[var(--card-bg,var(--color-surface-container-low))] border border-[color:var(--card-border,var(--color-edge))] text-[var(--card-fg,var(--color-on-surface))] has-[[data-card-link]]:relative has-[[data-card-link]:focus-visible]:outline has-[[data-card-link]:focus-visible]:outline-3 has-[[data-card-link]:focus-visible]:outline-offset-2 has-[[data-card-link]:focus-visible]:outline-[var(--color-primary)]',
  {
    variants: {
      variant: {
        // Light: the faint --elevation-0-5 lift; dark: none.
        flat: 'shadow-[var(--elevation-0-5)]',
        surface: 'bg-[var(--card-bg,var(--color-surface-elevated))] shadow-elevation-1',
        // Lift on hover (spring, elevation 1 → 2), sink on press, state layer
        // tint; see .nx-lift in themes/base.css.
        interactive:
          'nx-state-layer nx-lift cursor-pointer bg-[var(--card-bg,var(--color-surface-elevated))] shadow-elevation-1',
        // Marketing mode (@nexub/themes/marketing): 24px corners, soft shadow,
        // lift on hover, product accent via `accent`. Elsewhere a flat card.
        showcase: 'nx-mkt-showcase',
      },
      // Material. 'glass' needs data-material="glass" on the element (set in the
      // component) for the --glass-* vars to resolve. Single box-shadow carries
      // both the inset specular highlight and the drop shadow so neither clobbers
      // the other. Listed after `variant` so tailwind-merge lets it win on bg/border.
      surface: {
        solid: '',
        glass: glassSurfaceClass,
      },
    },
    defaultVariants: {
      variant: 'flat',
      surface: 'solid',
    },
  },
);

// 13.0: the dark top highlight (inset 0 1px 0 oklch(1 0 0 / .06)) as a 1px top band, so it
// never has to share a box-shadow list with --elevation-0-5 (which is `none` in dark). Solid cards only.
const CARD_HIGHLIGHT =
  'bg-[linear-gradient(to_bottom,light-dark(transparent,oklch(1_0_0/0.06))_1px,transparent_1px)]';

const toneBorderMap: Record<ToneValue, string> = {
  neutral: '',
  info: 'border-s-4 border-s-[var(--color-info)]',
  success: 'border-s-4 border-s-[var(--color-success)]',
  warning: 'border-s-4 border-s-[var(--color-warning)]',
  danger: 'border-s-4 border-s-[var(--color-error)]',
  leap: 'border-s-4 border-s-[var(--color-leap)]',
  bookub: 'border-s-4 border-s-[var(--color-bookub)]',
  payub: 'border-s-4 border-s-[var(--color-payub)]',
  founderub: 'border-s-4 border-s-[var(--color-founderub)]',
};

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  tone?: ToneValue;
  surface?: 'solid' | 'glass';
  /** `sheen`: a soft light follows the pointer. `tilt` (4.3): the card also leans toward the pointer in 3D.
   *  Opt-in; off for touch and reduced motion. */
  effect?: 'none' | 'sheen' | 'tilt';
  /** App or division accent for `variant="showcase"`: a coloured top edge and tint in marketing mode.
   *  An app key sets `data-product`, a division key `data-division`. Keys beyond leap, bookub, payub and
   *  founderub need `@nexub/themes/products` or `@nexub/themes/divisions` loaded. */
  accent?: ProductKey | DivisionKey;
  asChild?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    { className, variant = 'flat', surface = 'solid', effect = 'none', tone, accent, asChild = false, onPointerMove, children, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'div';
    const toneStyle = tone ? toneBorderMap[tone] : '';
    const sheen = effect === 'sheen' || effect === 'tilt';
    const handlePointerMove = usePointerSheen<HTMLDivElement>(sheen, onPointerMove);

    return (
      <Comp
        ref={ref}
        className={cn(cardVariants({ variant, surface }), surface !== 'glass' && variant !== 'showcase' && CARD_HIGHLIGHT, toneStyle, sheen && 'nx-sheen', effect === 'tilt' && 'nx-tilt', className)}
        onPointerMove={handlePointerMove}
        data-tone={tone}
        data-variant={variant ?? 'flat'}
        {...accentAttrs(accent)}
        data-material={surface === 'glass' ? 'glass' : undefined}
        {...props}
      >
        {children}
      </Comp>
    );
  },
);

Card.displayName = 'Card';

export type { DivisionKey, ProductKey };

export interface CardLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  asChild?: boolean;
}

/**
 * Makes the whole card one link (the "stretched link" pattern): put it around
 * the card's title. Its ::after covers the card, so the link has one
 * accessible name and the focus ring shows on the card. Give other
 * interactive elements inside the card `relative z-[1]` to keep them clickable.
 */
export const CardLink = React.forwardRef<HTMLAnchorElement, CardLinkProps>(
  ({ className, asChild = false, href, ...props }, ref) => {
    const Comp = asChild ? Slot : 'a';
    return (
      <Comp
        ref={ref}
        data-card-link=""
        className={cn(
          'text-inherit no-underline outline-none after:absolute after:inset-0 after:rounded-[inherit] after:content-[\'\']',
          className,
        )}
        href={safeHref(href)}
        {...props}
      />
    );
  },
);

CardLink.displayName = 'CardLink';
