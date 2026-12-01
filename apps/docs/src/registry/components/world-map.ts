import type { ComponentEntry } from '../types';

const entry: ComponentEntry = {
  meta: {
    slug: 'world-map',
    title: 'World Map',
    description: 'A dotted world map with a dot per country, sized by value, such as where your tenants or customers are.',
    category: 'Data Display',
    package: '@nexub/react',
    webOnly: 'Not ported yet (a 12.9 parity gap). On phones, list the countries and their counts, as the map’s hidden table does.',
    status: 'alpha',
    addedIn: '12.9.0',
    related: ['heatmap', 'bar-chart', 'country-badge', 'flag'],
  },
  usage: {
    whenToUse: [
      'Where things are, at a glance: tenants, customers or offices by country on a dashboard.',
      'A country filter people can pick from the map (`onSelect`), beside a list or table.',
    ],
    whenNotToUse: [
      'Comparing exact numbers: use BarChart (horizontal), which sorts and labels every value.',
      'Places inside a country (cities, addresses): the map has one position per country.',
    ],
  },
  props: [
    { name: 'points', type: '{ country: string; value: number; label?: string }[]', required: true, description: '`country` is an ISO 3166-1 alpha-2 code ("SG"; lower case works). Each country gets one dot at its label point, sized by `value` on a square-root scale (3 to 10 units of a 720-wide map). `label` replaces the formatted value in the tooltip and table, e.g. "42 tenants". Unknown codes, Antarctica, repeats and non-numbers are skipped, with a warning in development.' },
    { name: 'onSelect', type: '(country: string) => void', description: 'Called with the point’s `country`, as given, on click, Enter or Space. Each point becomes a button.' },
    { name: 'ariaLabel', type: 'string', default: '"World map"', description: 'The map’s accessible name and the caption of its hidden table (`messages.worldMap`).' },
    { name: 'formatValue', type: '(value: number) => string', default: 'Intl.NumberFormat', description: 'Formats `value` when a point has no `label`. Defaults to the provider locale’s number format.' },
    { name: 'className', type: 'string', description: 'On the `figure`. The map is 100% wide and keeps its 2:1 shape; size it with a max width.' },
  ],
  examples: [
    { title: 'Tenants by country', description: 'Hover or Tab to a dot for its flag, country name and count.' },
    { title: 'Empty', description: 'No points: the map with a "No data" note.' },
    { title: 'Select a country', description: '`onSelect` filters a list; Enter and Space work too.' },
  ],
  a11y: {
    roles: ['A `figure` named by `ariaLabel`. Each point is a focusable `img` named "Singapore: 42 tenants", or a `button` with `onSelect`. The land dots and the tooltip are hidden from assistive tech.'],
    keyboard: [
      { key: 'Tab', description: 'Moves between the points, largest value first.' },
      { key: 'Enter / Space', description: 'Calls `onSelect` with the country.' },
      { key: 'Escape', description: 'Hides the tooltip.' },
    ],
    screenReader: ['A visually hidden table, captioned with the map’s name, lists every country and its value, largest first.'],
    notes: [
      'Country names come from `Intl.DisplayNames` in the provider locale; the map itself never mirrors in right-to-left pages.',
      'Strict CSP: SVG attributes and classes only. The land is a precomputed grid from Natural Earth (public domain), Miller projection, Antarctica cropped; there is no geo library at runtime.',
    ],
  },
};

export default entry;
