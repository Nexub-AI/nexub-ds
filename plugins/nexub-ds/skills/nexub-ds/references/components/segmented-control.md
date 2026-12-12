# Segmented Control

Tab-style control for mutually exclusive selections.

- Package: `@nexub/react` · Category: Interactive · Status: stable
- Import: `import { SegmentedControl } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/segmented-control

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the segmented control. |
| `value` | `string` |  | The controlled selected value. |
| `defaultValue` | `string` |  | The initial selected value when uncontrolled. |
| `SegmentedControl.Item count` | `number` |  | 13.1: a number after the label (tabular, muted), e.g. how many rows the segment holds. Part of the accessible name ("Open 12"). |
| `SegmentedControl.Item tone` | `'default' \| 'attention'` | `'default'` | 13.1: `attention` shows `count` as a CountBadge, for segments that need action. Hidden at 0. |

## Example: Default

```tsx
import { SegmentedControl } from '@nexub/react';

export default function Example() {
  return (
    <SegmentedControl.Root defaultValue="month">
      <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
      <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
    </SegmentedControl.Root>
  );
}
```

More examples (Sizes, Counts): https://nexub-ds-docs.pages.dev/components/segmented-control
