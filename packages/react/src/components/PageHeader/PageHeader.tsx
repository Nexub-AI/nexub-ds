import * as React from 'react';
import { cn } from '../../utils/cn.js';

export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  breadcrumb?: React.ReactNode;
  /** 11.5: a row above the title, e.g. an EyebrowChip and status badges. Wraps on narrow screens. */
  eyebrow?: React.ReactNode;
  /** Heading level of the title. Use 2 or 3 when the page already has an h1. @default 1 */
  level?: 1 | 2 | 3;
  /** 10.3: sit the header on a padded, rounded panel. Under `data-expression="vivid"` the panel
   *  carries a soft wash of the accent; otherwise it is a plain tonal surface. One per page. */
  wash?: boolean;
  /** 13.2: a row under the description for search, filter chips, sort or a view switch.
   *  One row, 12px gaps, wraps on narrow screens. */
  toolbar?: React.ReactNode;
}

export const PageHeader = React.forwardRef<HTMLDivElement, PageHeaderProps>(
  ({ className, title, description, actions, breadcrumb, eyebrow, toolbar, level = 1, wash = false, ...props }, ref) => {
    const Heading = `h${level}` as const;
    return (
      <div
        ref={ref}
        // Styling hooks for the expression layers (@nexub/themes/vivid).
        data-nx="page-header"
        data-wash={wash ? '' : undefined}
        className={cn(
          // 10.6: the title row follows this header's own width (a query container), not the viewport.
          '@container flex flex-col gap-4',
          wash && 'rounded-shape-container bg-[var(--color-surface-container-low)] p-6',
          className,
        )}
        {...props}
      >
        {breadcrumb && <div>{breadcrumb}</div>}
        <div className="flex flex-col gap-2">
          {eyebrow && <div className="flex flex-wrap items-center gap-2">{eyebrow}</div>}
          {/* 13.2: actions sit on the title row, centred on it; the description goes below. */}
          <div data-nx="page-header-title-row" className="flex flex-col gap-2 @xl:flex-row @xl:items-center @xl:justify-between">
            {/* 13.2 (calm): 24/32 at 650, -0.015em. The vivid layer still sets its own weight and tracking. */}
            <Heading className="min-w-0 flex-1 text-[1.5rem] leading-8 ![font-weight:var(--page-title-weight,650)] ![letter-spacing:var(--page-title-tracking,-0.015em)] text-[var(--color-on-surface)] truncate">
              {title}
            </Heading>
            {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
          </div>
          {description && (
            <p className="-mt-1 text-body-sm text-[var(--color-on-surface-variant)]">{description}</p>
          )}
          {toolbar && <div data-nx="page-header-toolbar" className="mt-2 flex flex-wrap items-center gap-3">{toolbar}</div>}
        </div>
      </div>
    );
  },
);
PageHeader.displayName = 'PageHeader';
