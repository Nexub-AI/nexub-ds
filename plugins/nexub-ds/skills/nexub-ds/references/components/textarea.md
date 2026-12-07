# Textarea

A multi-line text input with configurable resize behaviour, size, and validation states.

- Package: `@nexub/react` · Category: Form & Input · Status: stable
- Import: `import { Textarea } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/textarea

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` |  | Placeholder text shown when the field is empty. |
| `disabled` | `boolean` |  | Disables the textarea. |
| `invalid` | `boolean` |  | Applies error styling to indicate a validation failure. |
| `rows` | `number` |  | Initial visible row count. |
| `resize` | `'none' \| 'vertical' \| 'horizontal' \| 'both'` | `'vertical'` | Controls resize handle visibility. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Controls font size and padding. |

## Example: Default

```tsx
import { Textarea } from '@nexub/react';

export default function Example() {
  return <div className="w-70"><Textarea placeholder="Enter your message…" /></div>;
}
```

More examples (Sizes, Invalid): https://nexub-ds-docs.pages.dev/components/textarea
