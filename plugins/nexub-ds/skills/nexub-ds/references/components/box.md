# Box

Generic container primitive with style token props.

- Package: `@nexub/react` · Category: Layout · Status: stable
- Import: `import { Box } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/box

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` |  | Merges props onto the immediate child element (Radix Slot). |

## Example: Default

```tsx
import { Box, Text } from '@nexub/react';

export default function Example() {
  return (
    <Box className="p-4 bg-surface-container-low rounded-shape-field">
      <Text size="body-sm">Content inside a Box</Text>
    </Box>
  );
}
```

More examples (Nested): https://nexub-ds-docs.pages.dev/components/box
