# Icon Chip

An icon on a tinted tile, in one of the category colours or the product accent.

- Package: `@nexub/react` · Category: Labels & Badges · Status: alpha
- Import: `import { IconChip } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/icon-chip

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `category` | `'accent' \| 'blue' \| 'amber' \| 'emerald' \| 'pink' \| 'violet' \| 'cyan' \| 'red' \| 'lime'` |  | Colour of the chip. `accent` is the product accent. Without it the chip is neutral. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the tile and its icon. |
| `shape` | `'square' \| 'circle'` | `'square'` | Rounded square or circle. |

## Example: Default

```tsx
import { IconChip } from '@nexub/react';
import { CreditCard } from '@nexub/icons';

export default function Example() {
  return (
    <IconChip category="violet">
      <CreditCard />
    </IconChip>
  );
}
```

More examples (Category colours, Sizes and shapes): https://nexub-ds-docs.pages.dev/components/icon-chip

Related: [badge](badge.md), [avatar](avatar.md)
