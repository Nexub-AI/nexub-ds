# Text

Paragraph text component with size, tone, and weight variants.

- Package: `@nexub/react` · Category: Typography · Status: stable
- Import: `import { Text } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/text

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'body-lg' \| 'body' \| 'body-sm' \| 'caption' \| 'label'` | `'body'` | Controls the font size and line height. |
| `tone` | `'default' \| 'secondary' \| 'muted' \| 'subtle' \| 'inverse' \| 'danger' \| 'success' \| 'warning'` |  | Color tone applied to the text. The status tones (11.1) meet 4.5:1 on every surface. |
| `weight` | `'regular' \| 'medium' \| 'semibold' \| 'bold'` |  | Font weight of the text. |
| `truncate` | `boolean` |  | Truncates text with an ellipsis when it overflows. |
| `lineClamp` | `number` |  | Clamps the text to a maximum number of lines. |
| `asChild` | `boolean` |  | Merges props onto the immediate child element (Radix Slot). |

## Example: Default

```tsx
import { Text } from '@nexub/react';

export default function Example() {
  return <Text>The Nexub design system provides accessible, token-driven components.</Text>;
}
```

More examples (Sizes, Tones): https://nexub-ds-docs.pages.dev/components/text
