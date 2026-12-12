// @vitest-environment node
// Design lint: component source must use Calm Depth tokens (ENHANCEMENTS_PLAN.md
// B2). Scans @nexub/react, @nexub/patterns and (11.6) @nexub/diagram components (not tests/stories).
// KNOWN is shrink-only: when you fix a file, lower or delete its entry.
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';

const RULES: Record<string, RegExp> = {
  // Legacy colour names; roles only (--color-text-disabled is the disabled state,
  // 13.0 --color-ring-new the Avatar story ring role, 13.1 --color-neutral-tint a status tint).
  'legacy-color':
    /--color-(?:bg|text-(?!disabled\b)|border|brand|neutral(?!-tint\b)|semantic|fill|accent|ring(?!-new\b)|chart)-|--color-(?:leap|bookub|payub|founderub)-\d|--color-(?:success|error|warning|info|primary|danger)-\d|\b(?:bg|text|border|ring|fill|stroke|from|to|via|outline|divide|placeholder|caret|accent|decoration)-(?:brand|accent|neutral|semantic|text|bg|border|ring)-/g,
  // Shape tokens (rounded-shape-*), rounded-full or rounded-none only.
  'legacy-radius': /\brounded(?:-[trblse]{1,2})?(?:-(?:xs|sm|md|lg|xl|2xl|3xl))?(?![\w\-[])/g,
  // Elevation tokens only (13.1: shadow-card is --elevation-card, the card lift).
  'legacy-shadow': /\bshadow-(?:xs|sm|md|lg|xl|2xl|plans|glow|lift|focus|inner|inner-highlight)\b/g,
  // The global :focus-visible outline is the one focus ring.
  'focus-ring-override': /\bfocus(?:-visible)?:(?:ring-(?!0\b)|ring-offset|outline-(?!none\b))/g,
  // Disabled is a colour state, never opacity.
  'opacity-disabled': /(?:disabled|data-\[disabled\]|aria-disabled|group-disabled|peer-disabled):opacity-/g,
  'raw-white-black': /\b(?:text|bg|border|fill)-(?:white|black)\b/g,
  'hex-color': /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?![0-9a-fA-F])/g,
  // Enter/exit is nx-motion (themes/base.css), not tailwindcss-animate.
  'tw-animate': /\b(?:animate-in|animate-out|fade-in-\d|fade-out-\d|zoom-in-\d|zoom-out-\d|slide-in-from-|slide-out-to-)/g,
  // One motion source: the spring tokens (duration-spatial-default …). Bare
  // `transition` is fine, it defaults to the effects spring.
  'raw-motion': /(?<![\w_[-])(?:duration-\d+|ease-(?:in|out|in-out|linear)(?![\w-]))/g,
  // RTL: logical spacing, borders, radii and alignment (ms/me, ps/pe, border-s/e,
  // rounded-s/e, text-start/end). left/right positions aren't linted: centring
  // (left-1/2) and explicit sides (Drawer side="left") are physical on purpose.
  'physical-direction': /(?<=^|[\s'"`:])-?(?:ml|mr|pl|pr)-|(?<=^|[\s'"`:])(?:border-[lr]|rounded-(?:[lr]|tl|tr|bl|br))(?=[-\s'"`]|$)|(?<=^|[\s'"`:])text-(?:left|right)(?=[\s'"`]|$)/gm,
  // Tailwind 3 emits nothing for an opacity modifier on a var() colour.
  'dead-opacity-modifier': /\[var\(--[a-z0-9-]+\)\]\/\d+/g,
  // 8.6 (K1): sizes come from the spacing, size and shape tokens (min-h-11,
  // rounded-shape-field), not arbitrary px. Hairlines (1px) and a px fallback
  // inside var(--token, 64px) are fine.
  // 10.4: type comes from the roles (text-body-sm, text-label-md …) or a rem/var size.
  'raw-type-size': /(?<=^|[\s'"`:])text-(?:xs|sm|base|lg|xl|[2-9]xl)(?=[\s'"`]|$)/gm,
  // 10.4: the cva form of disabled-by-opacity (disabled: { true: 'opacity-50' }).
  'opacity-disabled-cva': /disabled:\s*\{[^}]*\bopacity-\d/g,
  'raw-px': /-\[[^\]\s]*?(?<![\d.])(?!0px|1px)\d+(?:\.\d+)?px[^\]\s]*\]/g,
};

// file (relative to packages/) → rule → allowed count. Shrink-only; empty since 10.4.
const KNOWN: Record<string, Record<string, number>> = {};

const PACKAGES = path.resolve(__dirname, '../..');
const ROOTS = ['react/src/components', 'react/src/utils', 'react/src/hooks', 'patterns/src/components', 'diagram/src'];

function sourceFiles(): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.tsx?$/.test(e.name) && !/\.(test|stories)\.tsx?$/.test(e.name)) out.push(p);
    }
  };
  ROOTS.forEach((r) => walk(path.join(PACKAGES, r)));
  return out;
}

function violations(): Record<string, Record<string, number>> {
  const found: Record<string, Record<string, number>> = {};
  for (const file of sourceFiles()) {
    // Comments may mention old names; only code counts.
    const src = fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '');
    for (const [rule, re] of Object.entries(RULES)) {
      const text = rule === 'raw-px' ? src.replace(/var\(--[\w-]+,\s*\d+px\)/g, 'var()') : src;
      const n = text.match(re)?.length ?? 0;
      if (n) (found[path.relative(PACKAGES, file)] ??= {})[rule] = n;
    }
  }
  return found;
}

describe('design lint', () => {
  const found = violations();

  it('scans the component sources', () => {
    expect(sourceFiles().length).toBeGreaterThan(100);
  });

  it('no new violations (fix them, or shrink KNOWN after fixing old ones)', () => {
    // Exact match both ways: a new violation fails, and so does a fixed one
    // still listed in KNOWN (so the allowlist only ever shrinks).
    expect(found).toEqual(KNOWN);
  });
});
