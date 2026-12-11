import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LEVELS, ROLES, palettes, signaturePalettes, tonesAt } from './generate.mjs';
import { createSeedTheme, createSeedThemeCss } from '../src/seed.js';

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
const split = (v) => v.match(/^light-dark\((#[0-9a-f]{6}), (#[0-9a-f]{6})\)$/).slice(1);

const SEEDS = {
  red: '#ff0000',
  yellow: '#ffeb3b',
  cyan: '#00e5ff',
  grey: '#808080',
  'near-black': '#0a0a0a',
  'near-white': '#fafafa',
  'brand blue': '#4099f1',
  purple: '#7b1fa2',
};
const SURFACES = ['surface', 'surface-dim', 'surface-bright', 'surface-container-lowest', 'surface-container-low', 'surface-container', 'surface-container-high', 'surface-container-highest', 'surface-elevated'];

test('seeded accents meet the same WCAG pairs as generate.test.mjs, every seed × target × level × scheme', () => {
  const pal = palettes();
  const failures = [];
  for (const [name, seed] of Object.entries(SEEDS))
    for (const target of ['primary', 'tertiary'])
      for (const level of LEVELS) {
        const theme = createSeedTheme(seed, { contrast: level, target });
        for (const [scheme, col] of [['light', 0], ['dark', 1]]) {
          const fixed = (role) => {
            const t = tonesAt(ROLES[role], level);
            return pal[t[0]][t[col + 1]];
          };
          const hex = (role) => (theme[`--color-${role}`] ? split(theme[`--color-${role}`])[col] : fixed(role));
          const a = target;
          // 13.0: the primary is a fill (white text in both schemes); as text it is primary-text.
          const pairs =
            a === 'primary'
              ? [
                  ['on-primary', 'primary', 4.5],
                  ['on-primary-container', 'primary-container', 4.5],
                  ...SURFACES.map((s) => ['primary-text', s, 4.5]),
                  ...['surface', 'surface-container-low'].map((s) => ['primary', s, 3]),
                  ['inverse-primary', 'inverse-surface', 3],
                ]
              : [[`on-${a}`, a, 4.5], [`on-${a}-container`, `${a}-container`, 4.5], ...SURFACES.map((s) => [a, s, 4.5])];
          for (const [fg, bg, min] of pairs) {
            const r = ratio(hex(fg), hex(bg));
            if (r < min) failures.push(`${name}/${target}/${level}/${scheme} ${fg} on ${bg}: ${r.toFixed(2)} < ${min}`);
          }
        }
      }
  assert.deepEqual(failures, []);
});

test('the built-in primary seed reproduces roles.css primary tones', () => {
  const pal = signaturePalettes().primary;
  const theme = createSeedTheme('#0b66d6');
  assert.equal(theme['--color-primary'], `light-dark(${pal[45]}, ${pal[48]})`);
  assert.equal(theme['--color-on-primary-container'], `light-dark(${pal[37]}, ${pal[77]})`);
  assert.equal(theme['--color-primary-text'], `light-dark(${pal[40]}, ${pal[77]})`);
  assert.equal(theme['--color-inverse-primary'], `light-dark(${pal[80]}, ${pal[40]})`);
  assert.equal(createSeedTheme('#0b66d6', { contrast: 'high' })['--color-primary'], `light-dark(${pal[35]}, ${pal[48]})`);
});

test('roles per target', () => {
  assert.deepEqual(Object.keys(createSeedTheme('#4099f1')), [
    '--color-primary', '--color-on-primary', '--color-primary-container', '--color-on-primary-container', '--color-primary-text', '--color-inverse-primary',
  ]);
  assert.deepEqual(Object.keys(createSeedTheme('#4099f1', { target: 'tertiary' })), [
    '--color-tertiary', '--color-on-tertiary', '--color-tertiary-container', '--color-on-tertiary-container',
  ]);
});

test('#rgb equals #rrggbb; invalid input throws a clear error', () => {
  assert.deepEqual(createSeedTheme('#f80'), createSeedTheme('#FF8800'));
  for (const bad of ['red', '#ff00', 'ff0000', '#gggggg', '', '#ff0000ff', undefined])
    assert.throws(() => createSeedTheme(bad), /seed must be a hex colour/);
  assert.throws(() => createSeedTheme('#fff', { contrast: 'max' }), /contrast must be one of/);
  assert.throws(() => createSeedTheme('#fff', { target: 'secondary' }), /target must be/);
});

test('createSeedThemeCss', () => {
  const css = createSeedThemeCss('#7b1fa2', { selector: '.brand', target: 'tertiary', contrast: 'medium' });
  const theme = createSeedTheme('#7b1fa2', { target: 'tertiary', contrast: 'medium' });
  assert.equal(css, `.brand {\n${Object.entries(theme).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}\n`);
  assert.ok(createSeedThemeCss('#7b1fa2').startsWith(':root {\n  --color-primary: light-dark(#'));
});

test('createSeedRoles gives the same hex pairs as createSeedTheme (native)', async () => {
  const { createSeedRoles } = await import('../src/seed.js');
  const css = createSeedTheme('#7b1fa2', { contrast: 'high', target: 'tertiary' });
  const { light, dark } = createSeedRoles('#7b1fa2', { contrast: 'high', target: 'tertiary' });
  for (const [k, v] of Object.entries(css)) assert.deepEqual(split(v), [light[k.slice(8)], dark[k.slice(8)]]);
  assert.throws(() => createSeedRoles('blue'), TypeError);
});

test('contrastRatio matches the WCAG formula', async () => {
  const { contrastRatio } = await import('../src/seed.js');
  assert.equal(contrastRatio('#000000', '#ffffff').toFixed(2), '21.00');
  assert.equal(contrastRatio('#777777', '#ffffff').toFixed(2), ratio('#777777', '#ffffff').toFixed(2));
  assert.equal(contrastRatio('#ffffff', '#ffffff'), 1);
});

// Reference values from the APCA-W3 0.1.9 README (Myndex/apca-w3), to full precision.
test('apcaContrast matches the published APCA-W3 0.1.9 reference values', async () => {
  const { apcaContrast } = await import('../src/seed.js');
  const close = (got, want) => assert.ok(Math.abs(got - want) < 1e-9, `${got} ≠ ${want}`);
  close(apcaContrast('#888', '#fff'), 63.056469930209424);
  close(apcaContrast('#fff', '#888'), -68.54146436644962);
  close(apcaContrast('#000', '#aaa'), 58.146262578561334);
  close(apcaContrast('#aaa', '#000'), -56.24113336839742);
  close(apcaContrast('#112233', '#ddeeff'), 91.66830811481631);
  close(apcaContrast('#ddeeff', '#112233'), -93.06770049484275);
  assert.equal(apcaContrast('#777777', '#777777'), 0);
  assert.ok(apcaContrast('#000000', '#ffffff') > 106 && apcaContrast('#ffffff', '#000000') < -107);
});

test('createSeedStylesheet layers every contrast level like roles.css', async () => {
  const { createSeedStylesheet } = await import('../src/seed.js');
  const css = createSeedStylesheet('#e4572e');
  const block = (lvl) => Object.entries(createSeedTheme('#e4572e', { contrast: lvl })).map(([k, v]) => `  ${k}: ${v};`).join('\n');
  assert.ok(css.startsWith(`:root {\n${block('standard')}\n}`));
  assert.ok(css.includes(`:root[data-contrast='medium'], [data-contrast='medium'] :root {\n${block('medium')}\n}`));
  assert.ok(css.includes(`:root[data-contrast='high'], [data-contrast='high'] :root {\n${block('high')}\n}`));
  assert.ok(css.includes('@media (prefers-contrast: more)'));
  assert.ok(createSeedStylesheet('#e4572e', { target: 'tertiary', selector: '.acme' }).includes(".acme[data-contrast='high'], [data-contrast='high'] .acme {\n  --color-tertiary:"));
});

test('createSeedTokens is DTCG per scheme with the same hex as createSeedRoles', async () => {
  const { createSeedTokens, createSeedRoles } = await import('../src/seed.js');
  const { light, dark } = createSeedTokens('#7b1fa2');
  const roles = createSeedRoles('#7b1fa2');
  assert.deepEqual(light.color.primary, { $type: 'color', $value: roles.light.primary });
  assert.deepEqual(dark.color['on-primary-container'], { $type: 'color', $value: roles.dark['on-primary-container'] });
});
