// Text-only tone for content on surfaces (Heading, Label, HelperText,
// EyebrowChip, Countdown): accent roles (tone 40 / 80, AA on every surface).
// 12.11: its own module (was in control.ts), so these text components don't load
// the field and button chrome in control.ts.

import type { ToneValue } from '@nexub/core';

export const toneTextClasses: Record<ToneValue, string> = {
  neutral: 'text-[var(--color-on-surface-variant)]',
  info: 'text-[var(--color-info)]',
  success: 'text-[var(--color-success)]',
  warning: 'text-[var(--color-warning)]',
  danger: 'text-[var(--color-error)]',
  leap: 'text-[var(--color-leap)]',
  bookub: 'text-[var(--color-bookub)]',
  payub: 'text-[var(--color-payub)]',
  founderub: 'text-[var(--color-founderub)]',
};
