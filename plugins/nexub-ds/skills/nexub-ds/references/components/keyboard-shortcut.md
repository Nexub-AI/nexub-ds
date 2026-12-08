# Keyboard Shortcut

A key combination as `Kbd` keys joined by plus signs, read as one label.

- Package: `@nexub/react` · Category: Inline Primitives · Status: stable
- Import: `import { KeyboardShortcut } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/keyboard-shortcut

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `keys` | `string[]` |  | The keys in order, e.g. `['⌘', 'K']`. Read as "⌘+K" (`aria-label`); pass your own `aria-label` for a spoken form like "Command K". |

## Example: Default

```tsx
import { KeyboardShortcut } from '@nexub/react';

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <KeyboardShortcut keys={['⌘', 'K']} aria-label="Command K" />
      <KeyboardShortcut keys={['Ctrl', 'Shift', 'P']} />
    </div>
  );
}
```

More examples (In a menu): https://nexub-ds-docs.pages.dev/components/keyboard-shortcut

Related: [kbd](kbd.md), [command-palette](command-palette.md)
