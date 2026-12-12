import assert from 'node:assert/strict';
import { test } from 'node:test';
import { peopleColors, STATUS_COLORS, statusTints } from './generate.mjs';
import { LEVELS, P3_ROLES, PRODUCTS, ROLES, SPRINGS, chartCategorical, categoryColors, palettes, applyRem, remValues, rolesCss, signaturePalettes, spring, tertiary, tonesAt } from './generate.mjs';

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const s = parseInt(hex.slice(i, i + 2), 16) / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const SURFACES = ['surface', 'surface-dim', 'surface-bright', 'surface-container-lowest', 'surface-container-low', 'surface-container', 'surface-container-high', 'surface-container-highest', 'surface-elevated'];
// 13.0 Calm Depth: primary is a fill (white text on it in both schemes); as
// text or an icon on a surface it is primary-text. The other accents still
// double as text colours.
const ACCENTS = ['secondary', 'tertiary', 'error', 'success', 'warning', 'info', ...PRODUCTS];
// Where fields and controls sit: the page, cards, field fills and dialogs.
const FIELD_SURFACES = ['surface', 'surface-container-lowest', 'surface-container-low', 'surface-container', 'surface-elevated'];
const PAIRS = [
  ['on-primary', 'primary', 4.5],
  ['on-primary-container', 'primary-container', 4.5],
  ...SURFACES.map((s) => ['primary-text', s, 4.5]),
  // Non-text: focus ring and indicators on the page and cards (WCAG 1.4.11).
  ...['surface', 'surface-container-low'].map((s) => ['primary', s, 3]),
  ['on-surface', 'selected', 4.5],
  ['on-surface-variant', 'selected', 4.5],
  ['primary-text', 'selected', 4.5],
  ...ACCENTS.flatMap((a) => [
    [`on-${a}`, a, 4.5],
    [`on-${a}-container`, `${a}-container`, 4.5],
    ...SURFACES.map((s) => [a, s, 4.5]), // accents double as link/text color
  ]),
  ...['on-surface', 'on-surface-variant', 'on-surface-muted'].flatMap((t) => SURFACES.map((s) => [t, s, 4.5])),
  // Field borders: 3:1 wherever a field sits (WCAG 1.4.11).
  ...FIELD_SURFACES.map((s) => ['outline', s, 3]),
  ['inverse-on-surface', 'inverse-surface', 4.5],
  // 13.1: text on the page and cards by name, and the status text-on-tint pairs.
  ...['on-surface', 'on-surface-variant', 'on-surface-muted', 'primary-text'].flatMap((t) => ['ground', 'card', 'pane'].map((s) => [t, s, 4.5])),
  ...['ground', 'card', 'pane'].map((s) => ['outline', s, 3]),
  ...['info', 'neutral'].map((k) => [`on-${k}-tint`, `${k}-tint`, 4.5]),
  ['inverse-primary', 'inverse-surface', 3],
];

// Every role pair at every level × scheme × brand, over a palette set.
function aaFailures(pal) {
  const failures = [];
  for (const brand of ['primary', ...PRODUCTS]) {
    const roles = { ...ROLES, ...tertiary(brand) };
    for (const level of LEVELS) {
      for (const [scheme, col] of [['light', 1], ['dark', 2]]) {
        const hex = (role) => {
          const t = tonesAt(roles[role], level);
          return pal[t[0]][t[col]];
        };
        for (const [fg, bg, min] of PAIRS) {
          const r = ratio(hex(fg), hex(bg));
          if (r < min) failures.push(`${brand}/${level}/${scheme} ${fg} on ${bg}: ${r.toFixed(2)} < ${min}`);
        }
      }
    }
  }
  return failures;
}

test('every role pair meets WCAG AA in light/dark × standard/medium/high × every brand', () => {
  assert.deepEqual(aaFailures(palettes()), []);
});

// APCA (12.6): reported beside WCAG 2, not a gate. For each pair, the lowest
// WCAG ratio and the lowest |Lc| over every brand × level × scheme, on the
// shipped (signature) palettes. Read it in the test output (node --test).
test('report: APCA Lc beside the WCAG 2 ratio for every role pair', async (t) => {
  const { apcaContrast } = await import('../src/seed.js');
  const pal = { ...palettes(), ...signaturePalettes() };
  const rows = PAIRS.map(([fg, bg, min]) => {
    let wcag = Infinity;
    let lc = Infinity;
    for (const brand of ['primary', ...PRODUCTS]) {
      const roles = { ...ROLES, ...tertiary(brand) };
      for (const level of LEVELS)
        for (const col of [1, 2]) {
          const hex = (role) => {
            const tn = tonesAt(roles[role], level);
            return pal[tn[0]][tn[col]];
          };
          wcag = Math.min(wcag, ratio(hex(fg), hex(bg)));
          lc = Math.min(lc, Math.abs(apcaContrast(hex(fg), hex(bg))));
        }
    }
    return { fg, bg, min, wcag, lc };
  });
  t.diagnostic('pair · WCAG 2 min (gate) · APCA |Lc| min (report)');
  for (const r of rows) t.diagnostic(`${r.fg} on ${r.bg} · ${r.wcag.toFixed(2)} ≥ ${r.min} · Lc ${r.lc.toFixed(1)}`);
  assert.equal(rows.length, PAIRS.length);
  assert.ok(rows.every((r) => Number.isFinite(r.lc)));
});

// ─── Signature style (data-style="signature") ───────────────────────────────

test('signature: every role pair meets WCAG AA in light/dark × standard/medium/high × every brand', () => {
  assert.deepEqual(aaFailures({ ...palettes(), ...signaturePalettes() }), []);
});

// 13.0 Calm Depth: a cool grey (blue channel highest, a hair) with no visible
// cast: the RGB spread stays small, and the ramp is blue-leaning, never warm.
test('signature: neutrals are a faint cool grey (no lavender or brown cast)', () => {
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const { neutral } = signaturePalettes();
  for (const t of [4, 9, 14, 19, 22, 26, 87, 89, 92, 95, 97]) {
    const [r, g, b] = rgb(neutral[t]);
    assert.ok(Math.max(r, g, b) - Math.min(r, g, b) <= 6, `neutral-${t} ${neutral[t]} has a visible cast`);
    assert.ok(b >= r, `neutral-${t} ${neutral[t]} leans warm`);
  }
});

test('styles: Signature on :root re-points every palette tone the roles read (the only style since 9.0)', () => {
  const css = rolesCss();
  const sig = signaturePalettes();
  const blocks = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, sel, body]) => [sel.replace(/\/\*[\s\S]*?\*\//g, '').trim(), body]);
  const own = blocks.filter(([, body]) => /--(color-palette|shape|elevation|type)-[\w-]+:/.test(body));
  // Exactly one block declares palette, shape, elevation or tracking values, on :root.
  assert.deepEqual(own.map(([sel]) => sel), [':root']);
  const signature = Object.fromEntries([...own[0][1].matchAll(/(--[\w-]+): ([^;]+);/g)].map((m) => [m[1], m[2]]));
  for (const [, name] of css.matchAll(/var\((--color-palette-[\w-]+)\)/g)) {
    const [, p, t] = name.match(/^--color-palette-(.+)-(\d+)$/);
    if (p in sig) assert.equal(signature[name], sig[p][t], `${name} signature`);
  }
  assert.doesNotMatch(css, /data-style/);
});

test('every role tone exists in the generated palettes', () => {
  const pal = palettes();
  for (const [role, entry] of Object.entries({ ...ROLES, ...tertiary('leap') }))
    for (const level of LEVELS) {
      const [p, ...tones] = tonesAt(entry, level);
      for (const t of tones) assert.ok(pal[p]?.[t], `${role}/${level}: palette ${p} tone ${t}`);
    }
});

test('medium contrast sits between standard and high', () => {
  for (const [role, entry] of Object.entries(ROLES)) {
    const [, l, d] = tonesAt(entry, 'medium');
    const [, sl, sd, hl, hd] = entry;
    assert.ok(l >= Math.min(sl, hl) && l <= Math.max(sl, hl), `${role} light`);
    assert.ok(d >= Math.min(sd, hd) && d <= Math.max(sd, hd), `${role} dark`);
  }
});

test('P3 block boosts chroma of accent fills only, at every level and brand', () => {
  const css = rolesCss();
  const p3 = css.slice(css.indexOf('@media (color-gamut: p3)'));
  assert.ok(p3.includes('@supports (color: oklch(from red l c h))'));
  const decls = [...p3.matchAll(/--color-([\w-]+): (.*);/g)];
  assert.deepEqual([...new Set(decls.map((m) => m[1]))].sort(), [...P3_ROLES].sort());
  for (const [, role, value] of decls)
    assert.match(value, /^light-dark\(oklch\(from var\(--color-palette-[\w-]+\) l calc\(c \* 1\.18\) h\), oklch\(from .* h\)\)$/, role);
  for (const sel of ["[data-contrast='medium']", "[data-contrast='high']", "[data-product='leap']"]) assert.ok(p3.includes(sel), sel);
});

// ─── Category colours (10.3) ─────────────────────────────────────────────────

test('category colours clear 4.5:1 as text on surfaces and inside their container (light & dark)', () => {
  const pal = palettes();
  const failures = [];
  for (const c of categoryColors())
    for (const col of [0, 1]) {
      const scheme = col ? 'dark' : 'light';
      const inside = ratio(c.onContainer[col], c.container[col]);
      if (inside < 4.5) failures.push(`${c.name} ${scheme} on-container: ${inside.toFixed(2)}`);
      for (const s of ['surface', 'surface-container', 'surface-container-high']) {
        const [p, ...t] = ROLES[s];
        const r = ratio(c.text[col], pal[p][t[col]]);
        if (r < 4.5) failures.push(`${c.name} ${scheme} text on ${s}: ${r.toFixed(2)}`);
      }
    }
  assert.deepEqual(failures, []);
});

// ─── Chart palettes ──────────────────────────────────────────────────────────

test('categorical chart colours clear 3:1 on surface and surface-container (light & dark)', () => {
  const pal = palettes();
  const failures = [];
  chartCategorical().forEach((pair, i) =>
    pair.forEach((hex, col) => {
      for (const s of ['surface', 'surface-container']) {
        const [p, ...t] = ROLES[s];
        const r = ratio(hex, pal[p][t[col]]);
        if (r < 3) failures.push(`chart-${i + 1} ${col ? 'dark' : 'light'} on ${s}: ${r.toFixed(2)}`);
      }
    }),
  );
  assert.deepEqual(failures, []);
});

// Colour-vision deficiency: Machado et al. (2009) severity-1 matrices applied to
// linear sRGB, distances in CIEDE2000.
const MACHADO = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
const linRgb = (hex) =>
  [1, 3, 5].map((i) => {
    const s = parseInt(hex.slice(i, i + 2), 16) / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
const simulate = (rgb, m) => m.map((row) => Math.min(1, Math.max(0, row[0] * rgb[0] + row[1] * rgb[1] + row[2] * rgb[2])));
function lab([r, g, b]) {
  const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : ((24389 / 27) * t + 16) / 116);
  const x = f((0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047);
  const y = f(0.2126729 * r + 0.7151522 * g + 0.072175 * b);
  const z = f((0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
function de2000([L1, a1, b1], [L2, a2, b2]) {
  const rad = Math.PI / 180;
  const Cb = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cb ** 7 / (Cb ** 7 + 25 ** 7)));
  const [ap1, ap2] = [(1 + G) * a1, (1 + G) * a2];
  const [C1, C2] = [Math.hypot(ap1, b1), Math.hypot(ap2, b2)];
  const hue = (b, a) => (a === 0 && b === 0 ? 0 : ((Math.atan2(b, a) / rad) + 360) % 360);
  const [h1, h2] = [hue(b1, ap1), hue(b2, ap2)];
  let dh = 0;
  if (C1 * C2) dh = Math.abs(h2 - h1) <= 180 ? h2 - h1 : h2 - h1 > 180 ? h2 - h1 - 360 : h2 - h1 + 360;
  const dH = 2 * Math.sqrt(C1 * C2) * Math.sin((dh / 2) * rad);
  const [Lb, Cpb] = [(L1 + L2) / 2, (C1 + C2) / 2];
  let hb = h1 + h2;
  if (C1 * C2) hb = Math.abs(h1 - h2) <= 180 ? hb / 2 : hb < 360 ? (hb + 360) / 2 : (hb - 360) / 2;
  const T = 1 - 0.17 * Math.cos((hb - 30) * rad) + 0.24 * Math.cos(2 * hb * rad) + 0.32 * Math.cos((3 * hb + 6) * rad) - 0.2 * Math.cos((4 * hb - 63) * rad);
  const Rc = 2 * Math.sqrt(Cpb ** 7 / (Cpb ** 7 + 25 ** 7));
  const Rt = -Math.sin(2 * 30 * Math.exp(-(((hb - 275) / 25) ** 2)) * rad) * Rc;
  const Sl = 1 + (0.015 * (Lb - 50) ** 2) / Math.sqrt(20 + (Lb - 50) ** 2);
  const [Sc, Sh] = [1 + 0.045 * Cpb, 1 + 0.015 * Cpb * T];
  const [dl, dc, dhh] = [(L2 - L1) / Sl, (C2 - C1) / Sc, dH / Sh];
  return Math.sqrt(dl ** 2 + dc ** 2 + dhh ** 2 + Rt * dc * dhh);
}

test('CIEDE2000 matches Sharma et al. reference pair', () => {
  assert.equal(de2000([50, 2.6772, -79.7751], [50, 0, -82.7485]).toFixed(4), '2.0425');
});

const cvd = (() => {
  const failures = [];
  let min = Infinity;
  for (const [scheme, col] of [['light', 0], ['dark', 1]])
    for (const [name, m] of Object.entries(MACHADO)) {
      const L = chartCategorical().slice(0, 6).map((pair) => lab(simulate(linRgb(pair[col]), m)));
      for (let i = 0; i < 6; i++)
        for (let j = i + 1; j < 6; j++) {
          const d = de2000(L[i], L[j]);
          min = Math.min(min, d);
          if (j === i + 1 && d < 10) failures.push(`${scheme}/${name} chart-${i + 1}↔${j + 1}: ΔE00 ${d.toFixed(1)}`);
        }
    }
  return { failures, min };
})();

test(`first six chart colours stay apart under protan/deutan/tritan (adjacent ΔE00 ≥ 10; min all-pairs ΔE00 ${cvd.min.toFixed(1)})`, () => {
  assert.deepEqual(cvd.failures, []);
});

test('springs run 0 → 1, effects never overshoot, slower tokens take longer', () => {
  for (const [kind, speeds] of Object.entries(SPRINGS)) {
    const s = Object.fromEntries(Object.entries(speeds).map(([k, [d, st]]) => [k, spring(d, st)]));
    for (const { stops } of Object.values(s)) {
      assert.equal(stops[0], 0);
      assert.equal(stops.at(-1), 1);
      if (kind === 'effects') assert.ok(Math.max(...stops) <= 1, 'effects overshoot');
      if (kind === 'spatial') assert.ok(Math.max(...stops) < 1.01, 'spatial overshoot > 1%');
    }
    const ms = (x) => parseInt(x.duration, 10);
    assert.ok(ms(s.fast) < ms(s.default) && ms(s.default) < ms(s.slow), `${kind} durations`);
  }
});

test('remValues restates spacing and radius in rem, keeping hairlines and capsules in px', () => {
  const v = remValues({
    spacing: { px: { $value: '1px' }, '0-5': { $value: '2px' }, 4: { $value: '16px' } },
    shape: { control: { $value: '9999px' }, field: { $value: '12px' } },
  });
  assert.equal(v.get('--spacing-0-5'), '0.125rem');
  assert.equal(v.get('--spacing-4'), '1rem');
  assert.equal(v.get('--shape-field'), '0.75rem');
  assert.ok(!v.has('--spacing-px') && !v.has('--shape-control'));
});

test('applyRem rewrites only covered declarations, keeping comments and other tokens', () => {
  const groups = { type: { 'body-md': { size: { $value: '16px' }, lineHeight: { $value: '24px' } } } };
  const css = ':root {\n  --type-body-md-size: 16px; /** Body */\n  --type-body-md-lineHeight: 24px;\n  --border-width-1: 1px;\n}\n';
  assert.equal(applyRem(css, groups), ':root {\n  --type-body-md-size: 1rem; /** Body */\n  --type-body-md-lineHeight: 1.5rem;\n  --border-width-1: 1px;\n}\n');
});

// ─── Divisions (10.1) ────────────────────────────────────────────────────────
test('division fills reach AA under white text, and the ring 3:1 on every surface', async () => {
  const { DIVISIONS, divisionPalettes } = await import('./generate.mjs');
  const { contrastRatio } = await import('../src/seed.js');
  const { readFileSync } = await import('node:fs');
  const scales = JSON.parse(readFileSync(new URL('../tokens/color.json', import.meta.url), 'utf8')).color.accent;
  const value = (d, key) => {
    const v = scales[d][key].$value;
    return v.startsWith('{') ? scales[d][v.slice(1, -1).split('.').pop()].$value : v;
  };
  const neutral = signaturePalettes().neutral;
  const surfaces = Object.entries(ROLES).filter(([role]) => role.startsWith('surface'));
  assert.deepEqual(DIVISIONS, ['os', 'commerce', 'fintech', 'intelligence', 'autonomous']);
  for (const d of DIVISIONS) {
    for (const key of ['fill', 'fill-hover']) assert.ok(contrastRatio(value(d, key), '#ffffff') >= 4.5, `${d} ${key}`);
    for (const level of LEVELS) {
      const [, l, dk] = tonesAt(tertiary(d).tertiary, level);
      for (const [role, entry] of surfaces) {
        const [, sl, sd] = tonesAt(entry, level);
        assert.ok(contrastRatio(divisionPalettes()[d][l], neutral[sl]) >= 3, `${d} ring on ${role} (light, ${level})`);
        assert.ok(contrastRatio(divisionPalettes()[d][dk], neutral[sd]) >= 3, `${d} ring on ${role} (dark, ${level})`);
      }
    }
  }
});

// ─── 13.0 Calm Depth: people and status colours ──────────────────────────────
test('people: every ink clears 4.5:1 on its container (standard and high), light and dark', () => {
  for (const p of peopleColors())
    for (const i of [0, 1]) {
      assert.ok(ratio(p.onContainer[i], p.container[i]) >= 4.5, `person-${p.index} ${i ? 'dark' : 'light'}`);
      const hi = ratio(p.onContainerHigh[i], p.container[i]);
      assert.ok(hi >= ratio(p.onContainer[i], p.container[i]) && hi >= 4.5, `person-${p.index} high ${i ? 'dark' : 'light'}`);
    }
});

test('status: like 4.5:1 and online 3:1 on cards; white on the dark outgoing bubble 4.5:1', () => {
  const pal = signaturePalettes();
  const card = [pal.neutral[ROLES['surface-container-low'][1]], pal.neutral[ROLES['surface-container-low'][2]]];
  for (const i of [0, 1]) {
    assert.ok(ratio(STATUS_COLORS.like[i], card[i]) >= 4.5, `like ${i}`);
    assert.ok(ratio(STATUS_COLORS.online[i], card[i]) >= 3, `online ${i}`);
  }
  assert.ok(ratio('#ffffff', STATUS_COLORS.bubbleOut[1]) >= 4.5);
});

test('surfaces: the Calm Depth ramp stays in order in both schemes', () => {
  const order = ['surface-container-low', 'surface-container', 'surface-container-high', 'surface-container-highest'];
  const lt = order.map((r) => ROLES[r][1]);
  const dk = order.map((r) => ROLES[r][2]);
  assert.deepEqual([...lt].sort((a, b) => b - a), lt, 'light: each step darker');
  assert.deepEqual([...dk].sort((a, b) => a - b), dk, 'dark: each step lighter');
  assert.ok(ROLES.surface[1] < ROLES['surface-container-low'][1], 'light: cards are lighter than the page');
  assert.ok(ROLES.surface[2] < ROLES['surface-container-low'][2], 'dark: cards are lighter than the page');
});

test('13.1 status tints: ink on tint >= 4.5:1, high contrast at least as strong, light and dark', () => {
  for (const [k, t] of Object.entries(statusTints()))
    for (const i of [0, 1]) {
      const std = ratio(t.ink[i], t.tint[i]);
      assert.ok(std >= 4.5, `${k} ${i ? 'dark' : 'light'} ${std.toFixed(2)}`);
      const hi = ratio(t.inkHigh[i], t.tint[i]);
      assert.ok(hi >= std && hi >= 7, `${k} high ${i ? 'dark' : 'light'} ${hi.toFixed(2)}`);
    }
});
