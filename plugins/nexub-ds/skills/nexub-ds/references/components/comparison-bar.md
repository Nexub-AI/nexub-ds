# Comparison Bar

Two values on one split bar, with the numbers always shown as text.

- Package: `@nexub/react` · Category: Data Display · Status: alpha
- Import: `import { ComparisonBar } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/comparison-bar

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | What is compared. |
| `left` (required) | `{ label: string; value: number; color?: CategoryColor }` |  | The side at the inline start. |
| `right` (required) | `{ label: string; value: number; color?: CategoryColor }` |  | The side at the inline end. |
| `valueFormat` | `(value: number) => string` |  | Formats both values, on screen and in the text alternative. |
| `size` | `'sm' \| 'md'` | `'md'` | Bar height and type size. |
| `showValues` | `boolean` | `true` | The two values and the label above the bar. |
| `showLabels` | `boolean` | `true` | The two side labels under the bar. Turn off for all but one bar in a group. |
| `highlight` | `'higher' \| 'none'` | `'higher'` | The larger side takes the accent and the other is muted. A side with a `color` keeps it. |
| `aria-label` | `string` |  | Replaces the text alternative built from the props. |

## Example: Default

```tsx
import { ComparisonBar } from '@nexub/react';

export default function Example() {
  return (
    <div className="w-full max-w-sm">
      <ComparisonBar label="Goals" left={{ label: 'Team A', value: 3 }} right={{ label: 'Team B', value: 1 }} />
    </div>
  );
}
```

More examples (A group of comparisons): https://nexub-ds-docs.pages.dev/components/comparison-bar

Related: [progress](progress.md), [description-list](description-list.md)
