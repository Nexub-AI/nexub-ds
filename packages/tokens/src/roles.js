// @ts-check
// Role → tone table and HCT palette generation, shared by the build
// (scripts/generate.mjs → dist/css/roles.css) and the runtime seed theming
// entry (@nexub/tokens/seed). Plain JS so the build script can import it
// before tsc runs; tsc (allowJs) emits it and its .d.ts into dist/js.
//
// @material/material-color-utilities is pinned to 0.3.0: 0.4.0 ships broken ESM.
import { Hct, TonalPalette, argbFromHex, hexFromArgb } from '@material/material-color-utilities';

/** @typedef {[palette: string, light: number, dark: number, highLight: number, highDark: number]} RoleTones */
/** @typedef {'standard' | 'medium' | 'high'} ContrastLevel */

// 5/15/25/35/45/65/76/85 exist for data-contrast="medium" (halfway tones).
// 13.0 adds the Calm Depth tones (9, 14, 19, 26, 36, 37, 48, 74, 77, 88, 89, 97).
export const TONES = [
  0, 4, 5, 6, 9, 10, 12, 14, 15, 17, 19, 20, 22, 24, 25, 26, 30, 35, 36, 37, 40, 45, 48, 50, 60, 65, 70, 72, 74, 76, 77, 80, 85, 87,
  88, 89, 90, 92, 94, 95, 96, 97, 98, 99, 100,
];

/** Tonal palette from a hex colour: its own hue and chroma (brand fidelity).
 * @param {string} hex */
export function tonalPalette(hex) {
  const hct = Hct.fromInt(argbFromHex(hex));
  return TonalPalette.fromHueAndChroma(hct.hue, hct.chroma);
}

/** @param {TonalPalette} pal @param {number} tone */
export const toneHex = (pal, tone) => hexFromArgb(pal.tone(tone));

// role → [palette, light tone, dark tone, light tone (high), dark tone (high)]
// High contrast pushes accents/outlines/secondary text further from surfaces.
/** @param {string} pal @returns {Record<string, RoleTones>} */
export const accent = (pal) => ({
  [pal]: [pal, 40, 80, 30, 90],
  [`on-${pal}`]: [pal, 100, 20, 100, 10],
  [`${pal}-container`]: [pal, 90, 30, 90, 30],
  [`on-${pal}-container`]: [pal, 10, 90, 0, 100],
});
/** @type {Record<string, RoleTones>} */
export const ROLES = {
  ...accent('primary'),
  // 13.0 Calm Depth: a saturated primary in both schemes with white text (the
  // dark primary used to be a pastel tone 80 with dark text, which read as
  // disabled). Containers and the selected row use primary-soft (same hue, low
  // chroma) so they tint rather than shout.
  primary: ['primary', 45, 48, 35, 48],
  'on-primary': ['primary', 100, 100, 100, 100],
  'primary-container': ['primary-soft', 94, 22, 92, 20],
  'on-primary-container': ['primary', 37, 77, 25, 90],
  // Not an M3 role (13.0): primary as text or an icon on a surface (links,
  // selected labels). In dark the primary fill is too deep for text on cards.
  'primary-text': ['primary', 40, 77, 30, 90],
  // Not an M3 role (13.0): a selected list row. Text on it stays on-surface.
  selected: ['primary-soft', 95, 20, 92, 22],
  ...accent('secondary'),
  ...accent('error'),
  ...accent('success'),
  ...accent('warning'),
  ...accent('info'),
  // Product accents, always available (badges, dots, tags), whatever the
  // data-product. Tertiary is the *current* product; these name each one.
  ...accent('leap'),
  ...accent('bookub'),
  ...accent('payub'),
  ...accent('founderub'),
  // 13.0 Calm Depth surface ramp. Light: the page is one step toned and cards
  // (container-low) are white, so content separates by tone, not borders.
  // Dark ("Graphite"): neutral grey, each layer a visible step lighter.
  // The ramp stays in order in both schemes (container < high < highest).
  surface: ['neutral', 97, 9, 97, 9],
  'surface-dim': ['neutral', 87, 6, 87, 6],
  'surface-bright': ['neutral', 98, 24, 98, 24],
  'surface-container-lowest': ['neutral', 100, 4, 100, 4],
  'surface-container-low': ['neutral', 100, 14, 100, 14],
  'surface-container': ['neutral', 95, 19, 95, 19],
  'surface-container-high': ['neutral', 92, 22, 92, 22],
  'surface-container-highest': ['neutral', 89, 26, 89, 26],
  // Not an M3 role: floating layers (menus, popovers, dialogs). White in light,
  // lighter than the cards in dark.
  'surface-elevated': ['neutral', 100, 22, 100, 22],
  'on-surface': ['neutral', 10, 90, 0, 100],
  'on-surface-variant': ['neutral-variant', 36, 74, 20, 90],
  // Not an M3 role: tertiary text that still clears 4.5:1 on every container.
  'on-surface-muted': ['neutral-variant', 40, 70, 30, 80],
  // Field borders: 3:1 on cards (WCAG 1.4.11). Hairlines only where tone can't separate.
  outline: ['neutral-variant', 50, 60, 30, 80],
  'outline-variant': ['neutral-variant', 88, 24, 50, 60],
  'inverse-surface': ['neutral', 20, 90, 20, 90],
  'inverse-on-surface': ['neutral', 95, 20, 100, 0],
  'inverse-primary': ['primary', 80, 40, 80, 40],
  // Behind modals and under image captions; black in both themes.
  scrim: ['neutral', 0, 0, 0, 0],
  // 13.1 platform refresh: names for the page and its cards, so apps never pick
  // a container. ground is the page behind content (= surface); card is an
  // in-flow card on it (= surface-container-low: white in light, a graphite
  // step up in dark); pane is a raised side pane (DetailPanel), a half step
  // under the cards in dark.
  ground: ['neutral', 97, 9, 97, 9],
  card: ['neutral', 100, 14, 100, 14],
  pane: ['neutral', 100, 12, 100, 12],
  // 13.1 status tints (Badge soft): info is primary-container's pair, neutral
  // the filled field's. success/warning/error-tint are the brief's OKLCH values
  // (statusTints() in scripts/generate.mjs), not tonal roles.
  'info-tint': ['primary-soft', 94, 22, 92, 20],
  'on-info-tint': ['primary', 37, 77, 25, 90],
  'neutral-tint': ['neutral', 95, 19, 95, 19],
  'on-neutral-tint': ['neutral-variant', 36, 74, 20, 90],
};
// Product brands remap the tertiary family.
/** @param {string} product @returns {Record<string, RoleTones>} */
export const tertiary = (product) =>
  Object.fromEntries(
    Object.entries(accent('tertiary')).map(([role, [, ...tones]]) => [role, [product, ...tones]]),
  );

// Contrast levels. Medium sits halfway between standard and high, snapped
// to the nearest generated tone.
/** @type {ContrastLevel[]} */
export const LEVELS = ['standard', 'medium', 'high'];
/** @param {number} t */
const snap = (t) => TONES.reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a));
/** @param {RoleTones} entry @param {ContrastLevel} level @returns {[string, number, number]} */
export const tonesAt = ([pal, l, d, hl, hd], level) =>
  level === 'high' ? [pal, hl, hd] : level === 'medium' ? [pal, snap((l + hl) / 2), snap((d + hd) / 2)] : [pal, l, d];
