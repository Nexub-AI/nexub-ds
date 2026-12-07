# Eyebrow Chip

A compact eyebrow label, typically used above headings.

- Package: `@nexub/react` · Category: Labels & Badges · Status: stable
- Import: `import { EyebrowChip } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/eyebrow-chip

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `ToneValue` | `'neutral'` | Text colour. |
| `variant` | `'soft' \| 'gradient'` | `'soft'` | `gradient`: the marketing-mode chip; looks like `soft` outside `data-mode="marketing"`. |
| `live` | `boolean` | `false` | A decorative "live" dot before the label; it pings in marketing mode and stays still under reduced motion. |
| `leadingIcon` | `React.ReactNode` |  | Icon before the label. |

## Example: Default

```tsx
import { EyebrowChip } from '@nexub/react';

export default function Example() {
  return <EyebrowChip>New release</EyebrowChip>;
}
```

More examples (Usage, Gradient and live (marketing mode)): https://nexub-ds-docs.pages.dev/components/eyebrow-chip
