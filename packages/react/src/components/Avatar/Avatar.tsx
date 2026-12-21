'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { CATEGORY_COLORS } from '@nexub/core';
import type { CategoryColor } from '@nexub/core';
import { cn } from '../../utils/cn.js';
import { safeSrc } from '../../utils/safeHref.js';
import { useNexubMessages } from '../NexubProvider/NexubProvider.js';
import { personHue, type PersonHue } from '../../utils/personHue.js';

export const avatarVariants = cva(
  // 13.0: not clipped, so the status dot and the story ring draw in full; the image clips itself.
  'relative inline-flex items-center justify-center shrink-0 rounded-[var(--avatar-radius,9999px)] bg-[var(--avatar-bg,var(--color-surface-container-high))] text-[var(--avatar-fg,var(--color-on-surface-muted))] font-medium select-none',
  {
    variants: {
      size: {
        // 13.0: 22 / 32 / 40 / 48 / 58px.
        xs: 'h-[1.375rem] w-[1.375rem] text-[0.625rem]',
        sm: 'h-8 w-8 text-label-sm tracking-normal',
        md: 'h-10 w-10 text-body-sm',
        lg: 'h-12 w-12 text-body-md',
        xl: 'h-[3.625rem] w-[3.625rem] text-title-lg tracking-normal',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

const badgeSizeMap: Record<string, string> = {
  xs: 'h-1.5 w-1.5',
  sm: 'h-2 w-2',
  md: 'h-2.5 w-2.5',
  lg: 'h-3 w-3',
  xl: 'h-3.5 w-3.5',
};

// 13.0: the dot's 2.5px ring and the story ring's 2.5px gap are in the surface behind (ringColor).
const DOT_RING = 'shadow-[0_0_0_0.15625rem_var(--avatar-ring-color,var(--color-surface-container-low))]';
const STORY_RING: Record<'new' | 'seen', string> = {
  new: 'shadow-[0_0_0_0.15625rem_var(--avatar-ring-color,var(--color-surface-container-low)),0_0_0_0.3125rem_var(--color-ring-new)]',
  seen: 'shadow-[0_0_0_0.15625rem_var(--avatar-ring-color,var(--color-surface-container-low)),0_0_0_0.3125rem_var(--color-outline-variant)]',
};

// Static strings, so Tailwind sees every hue.
const PERSON: Record<PersonHue, string> = {
  1: 'bg-[var(--color-person-1-container)] text-[var(--color-on-person-1-container)]',
  2: 'bg-[var(--color-person-2-container)] text-[var(--color-on-person-2-container)]',
  3: 'bg-[var(--color-person-3-container)] text-[var(--color-on-person-3-container)]',
  4: 'bg-[var(--color-person-4-container)] text-[var(--color-on-person-4-container)]',
  5: 'bg-[var(--color-person-5-container)] text-[var(--color-on-person-5-container)]',
  6: 'bg-[var(--color-person-6-container)] text-[var(--color-on-person-6-container)]',
  7: 'bg-[var(--color-person-7-container)] text-[var(--color-on-person-7-container)]',
  8: 'bg-[var(--color-person-8-container)] text-[var(--color-on-person-8-container)]',
};

export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';

const statusColor: Record<AvatarStatus, string> = {
  online: 'bg-[var(--color-online)]',
  away: 'bg-[var(--color-warning)]',
  busy: 'bg-[var(--color-error)]',
  offline: 'bg-[var(--color-outline)]',
};

// 'auto': the same name always gets the same hue (a small string hash), skipping 'accent'.
function autoCategory(name: string | undefined): CategoryColor | undefined {
  if (!name) return undefined;
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return CATEGORY_COLORS[1 + (h % (CATEGORY_COLORS.length - 1))];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0] ?? '';
  if (parts.length === 1) return first.charAt(0).toUpperCase();
  const last = parts[parts.length - 1] ?? '';
  return (first.charAt(0) + last.charAt(0)).toUpperCase();
}

export interface AvatarProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatarVariants> {
  src?: string;
  name?: string;
  /** 10.3: colour of the initials fallback. `'auto'` picks a stable colour from `name`,
   *  so a list of people is easier to scan. Images are not affected. */
  category?: CategoryColor | 'auto';
  fallback?: React.ReactNode;
  badge?: boolean;
  badgeColor?: string;
  /** Presence dot, added to the accessible name ("Ada Lovelace, Away"). Replaces `badge` when both are set. */
  status?: AvatarStatus;
  /**
   * 13.0: a stable person id (user id or email). The initials get that person's hue,
   * `--color-person-N-container` with N = `personHue(person)`, the same on web and native.
   * Wins over `category`. Images are not affected.
   */
  person?: string;
  /**
   * 13.0: a story ring, 2.5px wide with a 2.5px gap of `ringColor`, drawn outside the avatar's box.
   * `new` = `--color-ring-new`, `seen` = `--color-outline-variant`. @default 'none'
   */
  ring?: 'new' | 'seen' | 'none';
  /**
   * 13.0: the surface behind the avatar, used for the status dot's ring and the story ring's gap.
   * Any CSS colour. @default 'var(--color-surface-container-low)'
   */
  ringColor?: string;
  /**
   * 13.2: colour of the initials. `neutral`: `--color-on-surface-variant` on
   * `--color-surface-container-high`, bold, for dense lists and tables where person colours are noise.
   * Wins over `person` and `category`. Images are not affected.
   * @default 'person'
   */
  tone?: 'person' | 'neutral';
}

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  (
    {
      className,
      size = 'md',
      src: srcProp,
      name,
      fallback,
      category: categoryProp,
      badge,
      badgeColor,
      status,
      person,
      ring = 'none',
      ringColor,
      tone = 'person',
      ...props
    },
    forwardedRef,
  ) => {
    // ringColor goes through the CSSOM, not a style attribute, so a strict CSP allows it.
    const ref = React.useCallback(
      (el: HTMLSpanElement | null) => {
        if (el) {
          if (ringColor) el.style.setProperty('--avatar-ring-color', ringColor);
          else el.style.removeProperty('--avatar-ring-color');
        }
        if (typeof forwardedRef === 'function') forwardedRef(el);
        else if (forwardedRef) forwardedRef.current = el;
      },
      [ringColor, forwardedRef],
    );
    const src = safeSrc(srcProp);
    // Remember which src failed, so a new src gets a fresh try.
    const [failedSrc, setFailedSrc] = React.useState<string>();
    // Fades in on load. Visible by default (server HTML, no-JS, cached images);
    // hidden only after hydration while a not-yet-loaded image draws nothing anyway.
    const [pendingSrc, setPendingSrc] = React.useState<string>();
    // Stable per src, so a re-render after load does not re-hide the image.
    const hideUntilLoaded = React.useCallback(
      (img: HTMLImageElement | null) => {
        if (img && !img.complete) setPendingSrc(img.getAttribute('src') ?? undefined);
      },
      [],
    );
    const neutral = tone === 'neutral';
    const hue = !neutral && person !== undefined ? personHue(person) : undefined;
    const category = neutral || hue ? undefined : categoryProp === 'auto' ? autoCategory(name) : categoryProp;
    const messages = useNexubMessages();
    const statusLabel = status ? messages.presence[status] : undefined;
    const label = [name, statusLabel].filter(Boolean).join(', ') || undefined;

    // 10.5: the dot pops when the status changes, never on first render.
    const lastStatus = React.useRef(status);
    const statusChanged = React.useRef(false);
    if (lastStatus.current !== status) {
      lastStatus.current = status;
      statusChanged.current = true;
    }

    const showImage = Boolean(src) && failedSrc !== src;
    const initials = name ? getInitials(name) : null;
    // An unnamed avatar is decorative: an unlabelled role="img" is an a11y violation.
    const labelled = Boolean(label || props['aria-label'] || props['aria-labelledby']);

    return (
      <span
        ref={ref}
        data-category={category}
        data-person={hue}
        data-ring={ring === 'none' ? undefined : ring}
        data-tone={neutral ? 'neutral' : undefined}
        className={cn(
          avatarVariants({ size }),
          category && 'bg-[var(--nx-cat-container)] text-[var(--nx-on-cat-container)]',
          hue && PERSON[hue],
          ring !== 'none' && STORY_RING[ring],
          neutral && 'bg-[var(--color-surface-container-high)] text-[var(--color-on-surface-variant)] font-bold',
          className,
        )}
        aria-label={label}
        role={labelled ? 'img' : undefined}
        aria-hidden={labelled ? undefined : true}
        {...props}
      >
        {showImage ? (
          <img
            src={src}
            alt={name ?? ''}
            ref={hideUntilLoaded}
            className={cn(
              'h-full w-full rounded-[inherit] object-cover transition-opacity duration-effects-default ease-effects-default',
              pendingSrc === src && 'opacity-0',
            )}
            onLoad={() => setPendingSrc(undefined)}
            onError={() => setFailedSrc(src)}
          />
        ) : initials ? (
          <span aria-hidden="true">{initials}</span>
        ) : fallback ? (
          <span className="inline-flex h-full w-full items-center justify-center overflow-hidden rounded-[inherit]">{fallback}</span>
        ) : (
          /* Generic user icon */
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-[55%] w-[55%]"
          >
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
          </svg>
        )}

        {(badge || status) && (
          <span
            // Keyed on the status, so the pop replays on every change.
            key={status}
            className={cn(
              // 13.0: outside any clipping, so the dot and its ring show in full at every size.
              'absolute bottom-0 end-0 rounded-full',
              DOT_RING,
              statusChanged.current && 'nx-tick',
              badgeSizeMap[size ?? 'md'],
              status ? statusColor[status] : (badgeColor ?? 'bg-[var(--color-success)]'),
            )}
            aria-hidden="true"
          />
        )}
      </span>
    );
  },
);

Avatar.displayName = 'Avatar';
