# StatCard

Metric display card showing a KPI value, label, optional delta, and icon.

- Package: `@nexub/patterns` · Category: Data · Status: stable
- Import: `import { StatCard } from '@nexub/patterns';`
- Docs: https://nexub-ds-docs.pages.dev/patterns/stat-card

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | Metric name label. |
| `value` (required) | `React.ReactNode` |  | Primary metric value. |
| `delta` | `string` |  | Change value (e.g. "+12.5%"). |
| `deltaType` | `'increase' \| 'decrease' \| 'neutral'` |  | Semantic direction of the delta. |
| `sentiment` | `'positive' \| 'negative' \| 'neutral'` |  | Colour of the delta, independent of the arrow. Defaults from `deltaType`; use it when a decrease is good news (e.g. churn down). |
| `icon` | `React.ReactNode` |  | Icon displayed in the card header. |
| `category` | `'accent' \| 'blue' \| 'amber' \| 'emerald' \| 'pink' \| 'violet' \| 'cyan' \| 'red' \| 'lime'` |  | Puts the icon on a tinted chip of this colour and colours the trend line to match. |
| `trend` | `number[]` |  | Recent values, drawn as a small trend line beside the delta. |
| `trendLabel` | `string` |  | Accessible summary of the trend. Without it the line is decorative. |
| `description` | `string` |  | Additional context below the value. |
| `animate` | `boolean` | `false` | Roll the digits when a number or string `value` changes (NumberTicker), announced politely. The first render never animates. |
| `size` | `'md' \| 'sm'` | `'md'` | Since 11.3. `sm` is the compact tile: less padding and a smaller value. |
| `note` | `ReactNode` |  | Since 11.3. An extra line inside the tile, under the change. |
| `tone` | `'default' \| 'bad-when-high'` | `'default'` | Since 11.3. `bad-when-high` inverts the derived colour, so an increase shows the danger tone (costs, churn, errors). `sentiment` still wins. |
| `change` | `number` |  | Since 11.3. The change as a number: sets the arrow from its sign and the text from `changeFormat`. Ignored when `delta` is set. |
| `changeFormat` | `'percent' \| 'absolute' \| ((change: number) => string)` | `'percent'` | Since 11.3. `percent` takes a fraction (0.125 → +12.5%); `absolute` signs the number (−12). |
| `changeLabel` | `ReactNode` |  | Since 11.3. Text after the change, e.g. "vs last month". |

## Example: Default

```tsx
import { StatCard } from '@nexub/patterns';

export default function Example() {
  return (
    <div className="w-60">
      <StatCard label="Total Revenue" value="$48,295" delta="+12.5%" deltaType="increase" description="vs last month" />
    </div>
  );
}
```

More examples (With icon, Animated, Category and trend, Compact, absolute change and bad-when-high): https://nexub-ds-docs.pages.dev/patterns/stat-card
