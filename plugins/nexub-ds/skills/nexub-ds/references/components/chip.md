# Chip

Compact label chip, optionally dismissible.

- Package: `@nexub/react` · Category: Labels & Badges · Status: stable
- Import: `import { Chip } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/chip

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onRemove` | `() => void` |  | When provided, renders a dismiss button that calls this handler. |
| `removeLabel` | `string` | `'Remove'` | Accessible name of the dismiss button (5.2), e.g. "Remove Bug". Use it when several chips sit together. |
| `size` | `'sm' \| 'md'` |  | Controls chip size. |

## Example: Default

```tsx
import { Chip } from '@nexub/react';

export default function Example() {
  return (
    <div className="flex gap-2 flex-wrap items-center justify-center">
      {['Design', 'Engineering', 'Product'].map((c) => <Chip key={c}>{c}</Chip>)}
    </div>
  );
}
```

More examples (Dismissible): https://nexub-ds-docs.pages.dev/components/chip
