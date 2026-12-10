import type { Metadata } from 'next';
import { PageIntro } from '@/components/kit';
import { CodeBlock } from '@/components/docs/CodeBlock';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Colors',
  description: 'Color roles generated from tonal palettes, light-dark aware, with contrast levels.',
};

const mono = 'font-mono text-label-sm';
const grid = 'grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-2';

const surfaces = [
  'surface-dim',
  'surface',
  'surface-bright',
  'surface-container-lowest',
  'surface-container-low',
  'surface-container',
  'surface-container-high',
  'surface-container-highest',
  'surface-elevated',
  'inverse-surface',
];
const accents = ['primary', 'secondary', 'tertiary', 'error', 'success', 'warning', 'info'];
const palettes = ['primary', 'secondary', 'neutral', 'neutral-variant', 'error', 'success', 'warning', 'leap', 'bookub', 'payub', 'founderub'];
const tones = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 99, 100];
const series = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => `${prefix}${i + 1}`);

/** A strip of chart colours, read straight from the CSS vars. */
function Ramp({ keys }: { keys: string[] }) {
  return (
    <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${keys.length}, 1fr)` }}>
      {keys.map((k) => (
        <div key={k} title={`--color-chart-${k}`}>
          <div className="h-9 rounded-shape-tooltip" style={{ background: `var(--color-chart-${k})` }} />
          <div className={mono + ' mt-1 text-center'}>{k}</div>
        </div>
      ))}
    </div>
  );
}

/** A role with its on-role text, so the swatch shows the real pairing. */
function Pair({ bg, fg, label }: { bg: string; fg: string; label: string }) {
  return (
    <div
      className="rounded-shape-field border border-outline-variant px-3.5 py-3"
      style={{ background: `var(--color-${bg})`, color: `var(--color-${fg})` }}
    >
      <div className="font-semibold">{label}</div>
      <div className={mono + ' opacity-90'}>--color-{bg}</div>
    </div>
  );
}

export default function ColorsPage() {
  return (
    <div className="docs-prose">
      <PageIntro
        eyebrow="Foundations"
        title="Colors"
        lead={
          <>
            Colors are <strong>roles</strong>, not swatches. Each role is a tone of a tonal palette generated
        (in HCT) from a seed color, so contrast is arithmetic: a tone gap of 50 guarantees 4.5:1. Every role
        is a <code>light-dark()</code> value, so it follows <code>data-theme</code> at any depth with no
        separate dark stylesheet. A build-time test checks every role pair against WCAG 2.2 AA in light,
        dark, medium and high contrast, for every brand. React Native gets the same roles, resolved to hex per scheme and contrast level, from <code>@nexub/tokens/native</code>.
          </>
        }
      />
      <CodeBlock lang="css" code={`background: var(--color-surface-container-low);
color: var(--color-on-surface);
/* Tailwind: bg-surface-container-low text-on-surface */`} />

      <h2>Surfaces</h2>
      <p>
        <strong>Calm Depth</strong> (13.0): content separates by tone, not lines. In light the page (
        <code>surface</code>) is one step toned and cards (<code>surface-container-low</code>) are white; in
        dark (Graphite) the page is a neutral grey and each layer is a visible step lighter: page, then cards,
        then fields (<code>surface-container</code>). Hover is <code>-high</code>, selected navigation is{' '}
        <code>-highest</code>, a selected list row is <code>selected</code>. Floating layers (menus, dialogs)
        use <code>surface-elevated</code>.
      </p>
      <div className={grid}>
        {surfaces.map((s) => (
          <Pair key={s} bg={s} fg={s === 'inverse-surface' ? 'inverse-on-surface' : 'on-surface'} label={s.replace('surface-', '').replace('-', ' ')} />
        ))}
      </div>

      <h2>Accents</h2>
      <p>
        Each accent comes as four roles: the color, its <code>on-</code> text, a quieter{' '}
        <code>-container</code>, and <code>on-…-container</code>. Brands (<code>data-product</code>)
        remap <strong>tertiary</strong>.
      </p>
      {accents.map((a) => (
        <div key={a} className="mb-2 grid grid-cols-2 gap-2">
          <Pair bg={a} fg={`on-${a}`} label={a} />
          <Pair bg={`${a}-container`} fg={`on-${a}-container`} label={`${a} container`} />
        </div>
      ))}

      <h2>Text and outlines</h2>
      <div className="mb-8 grid gap-1.5">
        {[
          ['on-surface', 'Primary text'],
          ['on-surface-variant', 'Secondary text'],
          ['on-surface-muted', 'Tertiary text (still ≥ 4.5:1 on every container)'],
          ['primary-text', 'Links and selected labels (primary as text)'],
        ].map(([role, label]) => (
          <div key={role} className="flex gap-3 items-baseline">
            <span className="min-w-0 sm:min-w-80" style={{ color: `var(--color-${role})` }}>{label}</span>
            <code className={mono}>--color-{role}</code>
          </div>
        ))}
        <div className="flex gap-3 items-center">
          <span className="w-30 h-8 rounded-md border border-outline" />
          <code className={mono}>--color-outline (≥ 3:1, field borders, focus)</code>
        </div>
        <div className="flex gap-3 items-center">
          <span className="w-30 h-8 rounded-md border border-outline-variant" />
          <code className={mono}>--color-outline-variant (hairlines, dividers)</code>
        </div>
      </div>

      <p>
        The primary is a fill with white text in both schemes. On a surface, as text or an icon, use{' '}
        <code>primary-text</code>: in dark the fill is too deep to read as text on a card.
      </p>

      <h2>People</h2>
      <p>
        Every person gets one stable colour for their avatar, status ring and message tint: a soft tint with
        a deep ink of the same hue, so a face never reads as a button. <code>personHue(id)</code> from{' '}
        <code>@nexub/react</code> and <code>@nexub/react-native</code> picks 1–8 (FNV-1a of the id), so the
        same person has the same colour in every Nexub app. No gradients.
      </p>
      <CodeBlock lang="css" code={`background: var(--color-person-3-container);
color: var(--color-on-person-3-container);   /* ≥ 4.5:1; high contrast pushes it further */
border-color: var(--color-person-3);          /* the solid accent: rings, chart dots */`} />
      <div className={grid}>
        {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
          <div
            key={n}
            className="flex items-center gap-3 rounded-shape-field px-3.5 py-3"
            style={{ background: `var(--color-person-${n}-container)`, color: `var(--color-on-person-${n}-container)` }}
          >
            <span className="size-3 rounded-full" style={{ background: `var(--color-person-${n})` }} />
            <span className={mono}>person-{n}</span>
          </div>
        ))}
      </div>
      <p>
        Status colours: <code>--color-online</code> (presence dot), <code>--color-like</code> (hearts),{' '}
        <code>--color-bubble-out</code> (outgoing messages; a calmer blue in dark), <code>--color-ring-new</code>{' '}
        (an unseen story) and <code>--color-edge</code> (the dark-mode card edge; transparent in light).
      </p>

      <h2>Contrast levels</h2>
      <p>
        Three levels: <strong>standard</strong> (the default), <strong>medium</strong> and{' '}
        <strong>high</strong>. Set <code>data-contrast</code> on <code>&lt;html&gt;</code> or on any
        subtree; without it, <code>prefers-contrast: more</code> selects high. Accents, secondary text and
        outlines move further from their surfaces; surfaces stay put. Medium takes the tone halfway
        between the other two, for users who want more separation without the starkness of high.
      </p>
      <CodeBlock lang="html" code={`<html data-contrast="medium">   <!-- standard | medium | high -->`} />
      <div className={grid}>
        {(['standard', 'medium', 'high'] as const).map((level) => (
          <div key={level} data-contrast={level} className="grid gap-2 p-3 rounded-shape-container bg-surface">
            <Pair bg="primary" fg="on-primary" label={`primary (${level})`} />
            <Pair bg="surface-container" fg="on-surface-variant" label="variant text" />
          </div>
        ))}
      </div>

      <h2>Data visualisation</h2>
      <p>
        Chart palettes are roles too: light-dark aware, generated in HCT. Use{' '}
        <code>--color-chart-*</code> (Tailwind: <code>fill-chart-1</code>, <code>bg-chart-seq-4</code>,{' '}
        <code>stroke-chart-div-7</code>).
      </p>
      <h3>Categorical</h3>
      <p>
        Eight series for unordered categories. Each clears 3:1 against <code>surface</code> and{' '}
        <code>surface-container</code> in both schemes (WCAG 1.4.11), and a build-time test simulates
        protanopia, deuteranopia and tritanopia to keep the first six apart. Past six series, label
        directly or group the rest as &ldquo;Other&rdquo;; never rely on colour alone.
      </p>
      <Ramp keys={series('', 8)} />
      <h3>Sequential</h3>
      <p>
        Seven steps of primary for ordered values (low → high). Step 1 is closest to the surface in
        either scheme.
      </p>
      <Ramp keys={series('seq-', 7)} />
      <h3>Diverging</h3>
      <p>
        Error → neutral → primary, for values either side of a midpoint (step 4). Swap the ends if
        &ldquo;negative&rdquo; is not bad news in your data.
      </p>
      <Ramp keys={series('div-', 7)} />

      <h2>Wide gamut</h2>
      <p>
        On P3 displays (<code>color-gamut: p3</code>, with relative colour support) the accent fills
        &mdash; primary, tertiary, the product accents, success, warning, error and info &mdash; gain 18%
        OKLCH chroma. Lightness is unchanged, so every contrast pair holds. Containers, text and surfaces
        stay in sRGB. Nothing to opt into.
      </p>

      <h2>Tonal palettes</h2>
      <p>
        The raw tones behind the roles, <code>--color-palette-&lt;name&gt;-&lt;tone&gt;</code>. Prefer roles;
        reach for a tone only for illustration or data visualisation.
      </p>
      {palettes.map((p) => (
        <div key={p} className="mb-1.5">
          <code className={mono}>{p}</code>
          <div className="grid overflow-hidden rounded-shape-tooltip" style={{ gridTemplateColumns: `repeat(${tones.length}, 1fr)` }}>
            {tones.map((t) => (
              <div key={t} title={`--color-palette-${p}-${t}`} className="h-7" style={{ background: `var(--color-palette-${p}-${t})` }} />
            ))}
          </div>
        </div>
      ))}

      <h2>Brand theming from a seed colour</h2>
      <p>
        For white-label products, pass one hex colour and the accent roles are regenerated from it with the same
        HCT tone table as the built-in themes, so every pair still meets WCAG AA in light, dark and every contrast
        level. Like Material 3, the seed is a starting hue, not a fixed swatch: a light yellow becomes a readable olive.
      </p>
      <CodeBlock lang="tsx" code={`<ThemeProvider seed="#e4572e">…</ThemeProvider>
// a product brand instead of the primary accent:
<ThemeProvider seed="#e4572e" seedTarget="tertiary">…</ThemeProvider>`} />
      <p>
        <code>ThemeProvider</code> loads the colour maths only when <code>seed</code> is set and applies the roles
        through the CSSOM, so it works under a strict CSP. Because that happens after hydration, server-rendered apps
        should also ship the static CSS to avoid a flash:{' '}
        <code>createSeedThemeCss(&apos;#e4572e&apos;)</code> from <code>@nexub/tokens/seed</code>. Seeding covers the
        primary (or tertiary) family; secondary, the chart palettes and P3 wide-gamut boosts stay on the Nexub brand.
      </p>

      <h2>Token tiers</h2>
      <p>
        Tokens come in three tiers. <strong>Reference</strong> tokens are raw values:{' '}
        <code>--color-palette-primary-40</code>, <code>--shape-field</code>. <strong>Semantic</strong> tokens are the
        roles on this page, such as <code>--color-primary</code>. <strong>Component</strong> tokens restyle one component
        without touching the roles it shares with others:
      </p>
      <CodeBlock lang="css" code={`.checkout {
  --button-filled-bg: var(--color-success);
  --button-filled-fg: var(--color-on-success);
  --card-radius: 24px;
}`} />
      <p>
        Component tokens are unset by default. Each component reads <code>var(--button-filled-bg, var(--color-primary))</code>,
        so the default resolves where the component sits, and nested <code>data-theme</code>,{' '}
        <code>data-contrast</code> and <code>data-product</code> keep working. Button (filled, tonal, outlined and
        text colours), fields (Input, Textarea and Select: background, text, border, radius), Card (background, text,
        border, radius) and Badge (radius) have them. Since 10.4 so do Dialog, Popover, menus, Tooltip, Toast and Avatar
        (background, text, radius), Tabs (text, active text, indicator), Table (header and border), Checkbox, Switch,
        Alert (radius) and the active navigation item. The full list, in DTCG format, is{' '}
        <code>@nexub/tokens/json/component</code>. Pick colours from the roles to keep the contrast guarantees.
      </p>

      <h2>Legacy names</h2>
      <p>
        <code>--color-bg-*</code>, <code>--color-text-*</code>, <code>--color-border-*</code>,{' '}
        <code>--color-semantic-*</code> and <code>--color-fill-*</code> still work. They alias the roles
        (e.g. <code>--color-text-primary</code> → <code>--color-on-surface</code>). New code should use the roles.
      </p>
    </div>
  );
}
