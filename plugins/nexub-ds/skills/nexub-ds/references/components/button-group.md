# Button Group

Groups related buttons together with optional attachment and orientation.

- Package: `@nexub/react` · Category: Actions · Status: stable
- Import: `import { ButtonGroup } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/button-group

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Lays out child buttons horizontally or vertically. |
| `attached` | `boolean` | `false` | Removes gap and merges borders between adjacent buttons. |

## Example: Default

```tsx
import { ButtonGroup, Button } from '@nexub/react';

export default function Example() {
  return (
    <ButtonGroup>
      <Button variant="filled">Save</Button>
      <Button variant="outlined">Cancel</Button>
    </ButtonGroup>
  );
}
```

More examples (Attached, Vertical): https://nexub-ds-docs.pages.dev/components/button-group
