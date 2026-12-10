import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

// WCAG 2.2 AA contrast for token pairs, resolved by the browser through the real
// theme cascade (light/dark × brand), so it keeps working when tokens move to
// OKLCH / color-mix in Phase 1.
// 12.6: APCA Lc (APCA-W3 0.1.9, same as apcaContrast in @nexub/tokens/seed) is
// computed beside each ratio and attached to the test as apca.txt. Report only:
// WCAG 2 stays the gate.

const index = JSON.parse(
  readFileSync(new URL('../storybook-static/index.json', import.meta.url), 'utf8'),
) as { entries: Record<string, { id: string; type: string }> };
const anyStory = Object.values(index.entries).find((e) => e.type === 'story')!.id;

const TEXT = 4.5; // 1.4.3
const UI = 3; // 1.4.11 (input borders, focus ring)

// [foreground, background, minimum]. `#fff` = components' hard-coded text-white.
const PAIRS: [string, string, number][] = [
  ['--color-on-info-container', '--color-surface', TEXT],
  ['--color-on-success-container', '--color-surface', TEXT],
  ['--color-on-warning-container', '--color-surface', TEXT],
  ['--color-on-error-container', '--color-surface', TEXT],
  ...['primary', 'info', 'success', 'warning', 'danger', 'accent'].flatMap((f) =>
    ['', '-hover'].map((h) => ['#fff', `--color-fill-${f}${h}`, TEXT] as [string, string, number]),
  ),
  ['--color-ring-default', '--color-surface', UI],
  ['--color-ring-default', '--color-surface-container-highest', UI],
  // Calm Depth roles (3.0 removed the legacy text-*/bg-* names; surface-elevated replaces surface-raised)
  ...['on-surface', 'on-surface-variant', 'on-surface-muted'].flatMap((t) =>
    ['surface', 'surface-elevated', 'surface-container-lowest', 'surface-container-low', 'surface-container-high', 'surface-container-highest'].map(
      (s) => [`--color-${t}`, `--color-${s}`, TEXT] as [string, string, number],
    ),
  ),
  ...['primary', 'tertiary', 'error', 'success', 'warning', 'info'].flatMap(
    (a) =>
      [
        [`--color-on-${a}`, `--color-${a}`, TEXT],
        [`--color-on-${a}-container`, `--color-${a}-container`, TEXT],
        // 13.0: primary is a fill (white text on it); text in the primary colour reads primary-text.
        [a === 'primary' ? '--color-primary-text' : `--color-${a}`, '--color-surface', TEXT],
      ] as [string, string, number][],
  ),
  ['--color-primary', '--color-surface', UI],
  ['--color-outline', '--color-surface', UI],
  ['--color-outline', '--color-surface-container-highest', UI],
  ['--color-inverse-on-surface', '--color-inverse-surface', TEXT],
];

// Failures that exist today; the test fails if one starts passing, so this
// list can only shrink. Phase 1 cleared the 8 Phase 0 entries.
const KNOWN = new Set<string>([]);

const contexts = ['light', 'dark'].flatMap((theme) =>
  ['standard', 'high'].flatMap((contrast) =>
    ['none', 'leap', 'bookub', 'payub', 'founderub'].map((brand) => ({ theme, contrast, brand })),
  ),
);

for (const { theme, contrast, brand } of contexts) {
  test(`contrast ${theme}/${contrast}/${brand}`, async ({ page }) => {
    const globals = `theme:${theme};contrast:${contrast};brand:${brand}`;
    await page.goto(`/iframe.html?id=${anyStory}&viewMode=story&globals=${globals}`);
    await page.waitForFunction(
      ([t, c, b]) =>
        document.body.classList.contains('sb-show-main') &&
        document.documentElement.dataset.theme === t &&
        (document.documentElement.dataset.contrast ?? 'standard') === c &&
        (document.documentElement.dataset.product ?? 'none') === b,
      [theme, contrast, brand],
    );

    const results = await page.evaluate((pairs) => {
      // Canvas resolves any CSS color (rgba, oklch, color-mix) to composited sRGB.
      const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
      const probe = document.createElement('div');
      probe.style.transition = 'none'; // a global color transition would report the previous value
      document.body.append(probe);
      const css = (v: string) => {
        probe.style.color = v.startsWith('--') ? `var(${v})` : v;
        return getComputedStyle(probe).color;
      };
      const paint = (...layers: string[]) => {
        ctx.clearRect(0, 0, 1, 1);
        for (const c of layers) {
          ctx.fillStyle = c;
          ctx.fillRect(0, 0, 1, 1);
        }
        return [...ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)];
      };
      const lum = (rgb: number[]) => {
        const [r, g, b] = rgb.map((v) => {
          const s = v / 255;
          return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      // APCA-W3 0.1.9 (SA98G): text on background, signed Lc.
      const apca = (text: number[], bg: number[]) => {
        const y = (rgb: number[]) => {
          const v = 0.2126729 * (rgb[0] / 255) ** 2.4 + 0.7151522 * (rgb[1] / 255) ** 2.4 + 0.072175 * (rgb[2] / 255) ** 2.4;
          return v > 0.022 ? v : v + (0.022 - v) ** 1.414;
        };
        const [t, b] = [y(text), y(bg)];
        if (Math.abs(b - t) < 0.0005) return 0;
        if (b > t) {
          const s = (b ** 0.56 - t ** 0.57) * 1.14;
          return s < 0.1 ? 0 : (s - 0.027) * 100;
        }
        const s = (b ** 0.65 - t ** 0.62) * 1.14;
        return s > -0.1 ? 0 : (s + 0.027) * 100;
      };
      const page = css('--color-surface');
      const out = pairs.map(([fg, bg]) => {
        const b = paint(page, css(bg));
        const f = paint(page, css(bg), css(fg));
        const [hi, lo] = [lum(f), lum(b)].sort((x, y) => y - x);
        return { ratio: (hi + 0.05) / (lo + 0.05), lc: apca(f, b) };
      });
      probe.remove();
      return out;
    }, PAIRS);
    await test.info().attach('apca.txt', {
      contentType: 'text/plain',
      body: PAIRS.map(([fg, bg, min], i) => `${fg} on ${bg}: WCAG ${results[i].ratio.toFixed(2)} (min ${min}) · APCA Lc ${results[i].lc.toFixed(1)}`).join('\n'),
    });
    const ratios = results.map((r) => r.ratio);

    const failing = PAIRS.flatMap(([fg, bg, min], i) =>
      ratios[i] < min ? [`${theme}/${contrast}/${brand} ${fg} on ${bg}: ${ratios[i].toFixed(2)} < ${min}`] : [],
    );
    const key = (s: string) => s.split(':')[0];
    expect(failing.filter((f) => !KNOWN.has(key(f))), 'new contrast failures').toEqual([]);
    const fixed = [...KNOWN].filter(
      (k) => k.startsWith(`${theme}/${contrast}/${brand} `) && !failing.some((f) => key(f) === k),
    );
    expect(fixed, 'now passing: remove from KNOWN').toEqual([]);
  });
}
