# Checkbox

Binary checkbox input built on Radix UI.

- Package: `@nexub/react` · Category: Form Controls · Status: stable
- Import: `import { Checkbox } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/checkbox

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` |  | The controlled checked state. |
| `defaultChecked` | `boolean` |  | The initial checked state when uncontrolled. |
| `disabled` | `boolean` |  | Disables the checkbox when true. |
| `required` | `boolean` |  | Marks the checkbox as required in a form. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Callback fired when the checked state changes. |

## Example: Default

```tsx
import { Checkbox } from '@nexub/react';

export default function Example() {
  return <Checkbox defaultChecked />;
}
```

More examples (With label, States, Sizes, invalid and read-only): https://nexub-ds-docs.pages.dev/components/checkbox
