# World Map

A dotted world map with a dot per country, sized by value, such as where your tenants or customers are.

- Package: `@nexub/react` · Category: Data Display · Status: alpha
- Import: `import { WorldMap } from '@nexub/react';`
- Web only: Not ported yet (a 12.9 parity gap). On phones, list the countries and their counts, as the map’s hidden table does.
- Docs: https://nexub-ds-docs.pages.dev/components/world-map

## When to use

- Where things are, at a glance: tenants, customers or offices by country on a dashboard.
- A country filter people can pick from the map (`onSelect`), beside a list or table.

## When not to use

- Comparing exact numbers: use BarChart (horizontal), which sorts and labels every value.
- Places inside a country (cities, addresses): the map has one position per country.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `points` (required) | `{ country: string; value: number; label?: string }[]` |  | `country` is an ISO 3166-1 alpha-2 code ("SG"; lower case works). Each country gets one dot at its label point, sized by `value` on a square-root scale (3 to 10 units of a 720-wide map). `label` replaces the formatted value in the tooltip and table, e.g. "42 tenants". Unknown codes, Antarctica, repeats and non-numbers are skipped, with a warning in development. |
| `onSelect` | `(country: string) => void` |  | Called with the point’s `country`, as given, on click, Enter or Space. Each point becomes a button. |
| `ariaLabel` | `string` | `"World map"` | The map’s accessible name and the caption of its hidden table (`messages.worldMap`). |
| `formatValue` | `(value: number) => string` | `Intl.NumberFormat` | Formats `value` when a point has no `label`. Defaults to the provider locale’s number format. |
| `className` | `string` |  | On the `figure`. The map is 100% wide and keeps its 2:1 shape; size it with a max width. |

## Example: Tenants by country

Hover or Tab to a dot for its flag, country name and count.

```tsx
import { WorldMap } from '@nexub/react';

const tenants = [
  { country: 'US', value: 128 },
  { country: 'GB', value: 64 },
  { country: 'SG', value: 42 },
  { country: 'IN', value: 37 },
  { country: 'DE', value: 21 },
  { country: 'BR', value: 12 },
  { country: 'AU', value: 9 },
  { country: 'AE', value: 4 },
];

export default function Example() {
  return (
    <WorldMap
      className="w-full max-w-3xl"
      ariaLabel="Tenants by country"
      points={tenants.map((t) => ({ ...t, label: `${t.value} tenants` }))}
    />
  );
}
```

More examples (Empty, Select a country): https://nexub-ds-docs.pages.dev/components/world-map

## Accessibility

- Roles: A `figure` named by `ariaLabel`. Each point is a focusable `img` named "Singapore: 42 tenants", or a `button` with `onSelect`. The land dots and the tooltip are hidden from assistive tech.
- `Tab`: Moves between the points, largest value first.
- `Enter / Space`: Calls `onSelect` with the country.
- `Escape`: Hides the tooltip.
- A visually hidden table, captioned with the map’s name, lists every country and its value, largest first.
- Country names come from `Intl.DisplayNames` in the provider locale; the map itself never mirrors in right-to-left pages.
- Strict CSP: SVG attributes and classes only. The land is a precomputed grid from Natural Earth (public domain), Miller projection, Antarctica cropped; there is no geo library at runtime.

Related: [heatmap](heatmap.md), [bar-chart](bar-chart.md), [country-badge](country-badge.md), [flag](flag.md)
