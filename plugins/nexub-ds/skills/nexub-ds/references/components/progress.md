# Progress

Horizontal progress bar with optional tone and animation.

- Package: `@nexub/react` · Category: Loading States · Status: stable
- Import: `import { Progress } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/progress

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` |  | Current progress value between 0 and max. |
| `max` | `number` | `100` | Maximum value of the progress bar. |
| `tone` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` |  | Semantic colour tone of the filled track. |
| `animated` | `boolean` | `false` | Adds a stripes-in-motion animation to the filled track. |

## Example: Default

```tsx
import { Progress } from '@nexub/react';

export default function Example() {
  return <div className="w-70"><Progress value={65} /></div>;
}
```

More examples (Tones, Animated): https://nexub-ds-docs.pages.dev/components/progress
