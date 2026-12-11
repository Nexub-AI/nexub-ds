// 13.0 "Calm Depth, warmed": the colours and the 0.5 elevation that the 13.0 tokens add.
//
// Each one is read from @nexub/tokens/native when it is there. The fallbacks below
// are for an older @nexub/tokens that predates them (a 13.0 @nexub/react-native
// installed beside a 12.x @nexub/tokens), so the theme never reads `undefined`.
// The fallback values are the 13.0 token values where they don't depend on the
// palette, and the nearest existing role or category colour where they do.
import type { ContrastLevel } from '@nexub/core';
import { native } from '@nexub/tokens/native';
import { personHue } from './person';

type Scheme = 'light' | 'dark';

/** The three colours of one person hue. */
export interface PersonColors {
  /** Avatar fill, tag background. */
  container: string;
  /** Initials and text on `container`. */
  onContainer: string;
  /** A stroke or mark in the person's hue on a surface (a name in a group chat, a ring). */
  accent: string;
}

/** Fixed-meaning colours for presence and messaging. */
export interface StatusColors {
  /** The online presence dot. */
  online: string;
  /** Hearts and likes. */
  like: string;
  /** Your own (outgoing) chat bubble. */
  bubbleOut: string;
  /** The ring around an avatar with something new (a story, a status). */
  ringNew: string;
  /** The 1px edge on a resting card in dark mode ('transparent' in light). */
  edge: string;
}

// What 13.0 adds to the native token object. Optional: absent before 13.0.
interface CalmDepthTokens {
  color: {
    people?: Partial<Record<ContrastLevel, Partial<Record<Scheme, PersonColors[]>>>>;
    status?: Partial<Record<Scheme, Partial<StatusColors>>>;
  };
  elevation: Record<string, Partial<Record<Scheme, string>> | undefined>;
  signature: { elevation: Record<string, Partial<Record<Scheme, string>> | undefined> };
}
const tokens = native as unknown as CalmDepthTokens;

// Fallback person hues: today's category colours, nearest hue first
// (1 blue, 2 violet, 3 rose, 4 orange, 5 gold, 6 green, 7 teal, 8 sky).
const PEOPLE_FALLBACK = ['blue', 'violet', 'pink', 'red', 'amber', 'emerald', 'cyan', 'lime'] as const;

/** The eight person hues for a contrast level and scheme (index 0 is hue 1). */
export function peopleColors(contrast: ContrastLevel, scheme: Scheme): PersonColors[] {
  const people = tokens.color.people?.[contrast]?.[scheme] ?? tokens.color.people?.standard?.[scheme];
  if (Array.isArray(people) && people.length === 8) return people;
  const categories = native.color.categories[scheme];
  return PEOPLE_FALLBACK.map((name) => {
    const c = categories[name];
    return { container: c.container, onContainer: c.onContainer, accent: c.color };
  });
}

/** The person colours for a stable id (see `personHue`). */
export function personColors(people: PersonColors[], id: string): PersonColors {
  return people[personHue(id) - 1]!;
}

const STATUS_FALLBACK: Record<Scheme, Omit<StatusColors, 'bubbleOut' | 'ringNew'>> = {
  light: { online: '#17a750', like: '#de1c46', edge: 'transparent' },
  dark: { online: '#47c86e', like: '#ff5065', edge: 'rgba(255,255,255,0.07)' },
};

/**
 * Status colours. `primary` is the theme's resolved primary: the light fallbacks
 * for the outgoing bubble and the "new" ring use it, and a seeded primary
 * (`seed`) replaces both in either scheme so they follow the brand colour.
 */
export function statusColors(scheme: Scheme, primary: string, seeded: boolean): StatusColors {
  const fromTokens = tokens.color.status?.[scheme] ?? {};
  const fallback: StatusColors = {
    ...STATUS_FALLBACK[scheme],
    bubbleOut: scheme === 'dark' ? '#1c65c8' : primary,
    ringNew: scheme === 'dark' ? '#5b9eff' : primary,
  };
  const status = { ...fallback, ...fromTokens };
  return seeded ? { ...status, bubbleOut: primary, ringNew: primary } : status;
}

/**
 * The two 13.0 roles, with fallbacks: `selected` (a selected list row) falls back
 * to secondary-container, `primary-text` (primary as text or an icon on a surface)
 * to primary. A seed that regenerates primary but has no `primary-text` of its own
 * takes the seeded primary, so text keeps the brand colour.
 */
export function withCalmDepthRoles<R extends Record<string, string>>(
  roles: R,
  seedRoles: Record<string, string> | undefined,
): R & { selected: string; 'primary-text': string } {
  const seededPrimary = seedRoles && 'primary' in seedRoles && !('primary-text' in seedRoles);
  return {
    ...roles,
    selected: roles.selected ?? roles['secondary-container']!,
    'primary-text': seededPrimary ? roles.primary! : (roles['primary-text'] ?? roles.primary!),
  };
}

// Light: the faintest lift, a 1–2px shadow. Dark: none (tone and the edge do the work).
const ELEVATION_0_5_FALLBACK: Record<Scheme, string | undefined> = {
  light: '0 1px 2px rgba(26,28,30,0.06)',
  dark: undefined,
};

// 'none', or a shadow whose only colour is `transparent` (the 13.0 dark 0.5 level): no shadow at all.
const visible = (v: string | undefined) =>
  v === undefined || v === 'none' || (/\btransparent\b/.test(v) && !/rgba?\(|hsla?\(|#/.test(v)) ? undefined : v;

/** `boxShadow` for an elevation level: the signature levels, plus 0.5 from the 13.0 tokens. */
export function elevationShadow(level: number, scheme: Scheme): string | undefined {
  if (!level) return undefined;
  if (level === 0.5) {
    const key = (o: CalmDepthTokens['elevation']) => o['0-5'] ?? o['0.5'];
    const v = key(tokens.signature.elevation)?.[scheme] ?? key(tokens.elevation)?.[scheme];
    return v === undefined ? ELEVATION_0_5_FALLBACK[scheme] : visible(v);
  }
  return visible((tokens.signature.elevation[level] ?? tokens.elevation[level])?.[scheme]);
}
