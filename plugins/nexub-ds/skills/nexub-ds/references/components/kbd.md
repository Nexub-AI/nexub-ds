# Kbd

Keyboard key display — renders a styled <kbd> element.

- Package: `@nexub/react` · Category: Inline Primitives · Status: stable
- Import: `import { Kbd } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/kbd

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `...props` | `React.HTMLAttributes<HTMLElement>` |  | All standard kbd HTML attributes are forwarded. |

## Example: Default

```tsx
import { Kbd } from '@nexub/react';

export default function Example() {
  return (
    <div className="flex gap-1 flex-wrap items-center justify-center">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </div>
  );
}
```

More examples (Combinations): https://nexub-ds-docs.pages.dev/components/kbd
