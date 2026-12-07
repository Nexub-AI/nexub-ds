# Bar Chart

Compare values across categories, grouped or stacked. Server-rendered SVG on the chart palette.

- Package: `@nexub/react` · Category: Data Display · Status: stable
- Import: `import { BarChart } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/bar-chart

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` |  | Accessible name of the chart and caption of its data table. |
| `data` (required) | `T[]` |  | One row per category, in order. |
| `index` (required) | `keyof T` |  | Key of the category label in each row (the x axis). |
| `series` (required) | `ChartSeries[]` |  | `{ key, label?, color? }` per series. `color` is 1–8 from the categorical chart palette; defaults to the series position. |
| `valueFormat` | `(value: number) => string` |  | Formats axis labels, hover text and the data table. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Plot height: 8, 12 or 16rem. |
| `legend` | `boolean` |  | Show the legend. Defaults to on for more than one series. |
| `stacked` | `boolean` | `false` | One bar per category with the series stacked. |
| `series[].color` | `1–8 \| 'good' \| 'warning' \| 'danger' \| 'neutral'` |  | 11.3: a palette colour or a semantic tone. |
| `series[].valueFormat` | `(value: number) => string` |  | 11.3: formats this series in the tooltip and table (one currency per series). |
| `integerTicks` | `boolean` |  | 11.3: gridlines on whole numbers only (counts). Also 11.3: a `null` or missing value is drawn as a gap (no bar, a break in the line) and listed as "—", not counted as 0. |
| `tableView` | `boolean \| string` |  | 11.3: a visible "Show as table" disclosure with the same data. Works without JS. |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | 11.3: categories down the side for long names and ranked lists. |
| `variant / totalKey` | `'default' \| 'waterfall' / keyof T` |  | 11.3: a waterfall of the first series from a running total; `totalKey` marks rows drawn from zero. |
| `colorOf` | `(row, series, index) => colour \| tone \| undefined` |  | 11.3: a colour per bar (e.g. over budget in danger). |
| `annotations` | `ChartAnnotation[]` |  | 12.3: labelled notes on the plot. `{ at, label }` marks one category with a dashed guide (add `series` to dot that series' value); `{ at, to, label }` shades a range. Notes on categories not in `data` are skipped. These three props apply to vertical bars. |
| `referenceLines` | `ChartReferenceLine[]` |  | 12.3: labelled straight lines. `{ value: 5000, label: 'Target' }` is horizontal and widens the axis to stay in view; `{ value: 'Mar', axis: 'category', label }` is vertical. `tone` (`good`, `warning`, `danger`, default `neutral`) colours the line only; labels stay neutral text. |
| `change` | `ChartChange` |  | 12.3: a callout above the plot, e.g. "Up 12% (+$1,200) since March": `{ from, to?, series?, invert?, locale?, label?, text? }`. The amount uses the series' `valueFormat`, then the chart's; the percentage uses `Intl` in `locale`. Rises are success, falls error (`invert` for costs and churn), no change is neutral. `text` replaces the sentence (translation). |

## Example: Grouped

```tsx
import { BarChart } from '@nexub/react';

const data = [
  { month: 'May', thisYear: 42, lastYear: 35 },
  { month: 'Jun', thisYear: 48, lastYear: 37 },
  { month: 'Jul', thisYear: 45, lastYear: 40 },
  { month: 'Aug', thisYear: 56, lastYear: 41 },
  { month: 'Sep', thisYear: 61, lastYear: 47 },
  { month: 'Oct', thisYear: 68, lastYear: 50 },
];

export default function Example() {
  return (
    <BarChart
      className="w-full"
      title="Revenue by month"
      data={data}
      index="month"
      series={[{ key: 'thisYear', label: '2026' }, { key: 'lastYear', label: '2025' }]}
      valueFormat={(v) => `$${v}k`}
    />
  );
}
```

More examples (Stacked, Interactive, Waterfall, Horizontal and per-bar tones, Change and reference lines): https://nexub-ds-docs.pages.dev/components/bar-chart

## Accessibility

- The chart is a `figure` named by `title`. The drawing is hidden from assistive tech; a visually hidden table carries every value.
- Colour is never the only cue: the legend and table name each series. Past six series, label directly or group the rest as "Other".
- 12.3: the change callout is visible text and describes the figure (`aria-describedby`). Annotations and reference lines are drawn and also listed in a visually hidden "Chart notes" list that describes the figure too.
- 12.3: the product accent stays out of charts, notes included: guides and labels use the outline and on-surface tokens, and only the change callout and a reference line `tone` take success or error, where the colour means good or bad.

Related: [line-chart](line-chart.md), [donut-chart](donut-chart.md), [sparkline](sparkline.md)
