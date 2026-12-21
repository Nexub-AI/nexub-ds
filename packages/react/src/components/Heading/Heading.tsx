import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '../../utils/cn.js';
import type { ToneValue } from '../Button/Button.js';
import { toneTextClasses } from '../../utils/tone.js';

export const headingVariants = cva('', {
  variants: {
    size: {
      display: 'text-[3.75rem] font-extrabold tracking-tight leading-none',
      h1: 'text-[3rem] font-bold tracking-tight leading-tight',
      h2: 'text-display-sm font-bold tracking-tight leading-tight',
      h3: 'text-[1.875rem] font-semibold leading-snug',
      h4: 'text-headline-sm font-semibold tracking-normal leading-snug',
      h5: 'text-title-lg font-semibold tracking-normal leading-snug',
      h6: 'text-body-md font-semibold leading-normal',
      // 13.2 (calm): weight 650 without a token change. `page` is the page title (24/32, as
      // PageHeader), `section` a section or card title (15/22).
      page: 'text-[1.5rem] leading-8 font-[650] tracking-[-0.015em]',
      section: 'text-[0.9375rem] leading-[1.375rem] font-[650] tracking-[-0.005em]',
    },
    weight: {
      regular: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
      extrabold: 'font-extrabold',
    },
  },
});

type HeadingSize = 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'page' | 'section';
type HeadingWeight = 'regular' | 'medium' | 'semibold' | 'bold' | 'extrabold';

const levelSizeMap: Record<1 | 2 | 3 | 4 | 5 | 6, HeadingSize> = {
  1: 'h1',
  2: 'h2',
  3: 'h3',
  4: 'h4',
  5: 'h5',
  6: 'h6',
};

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /**
   * Visual size, independent of `level`. 13.2: `page` = 24/32 at 650, -0.015em (the page title);
   * `section` = 15/22 at 650, -0.005em (a section or card title).
   * @default the size of `level` (h1 … h6)
   */
  size?: HeadingSize;
  tone?: ToneValue | 'default';
  weight?: HeadingWeight;
  asChild?: boolean;
}

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      level = 2,
      size,
      tone,
      weight,
      asChild = false,
      className,
      style,
      children,
      ...rest
    },
    ref,
  ) => {
    const resolvedSize = size ?? levelSizeMap[level];
    const Tag = `h${level}` as React.ElementType;
    const Comp = asChild ? Slot : Tag;

    return (
      <Comp
        ref={ref}
        className={cn(
          headingVariants({ size: resolvedSize, weight }),
          tone && tone !== 'default' && toneTextClasses[tone],
          className,
        )}
        style={style}
        data-tone={tone}
        {...rest}
      >
        {children}
      </Comp>
    );
  },
);

Heading.displayName = 'Heading';
