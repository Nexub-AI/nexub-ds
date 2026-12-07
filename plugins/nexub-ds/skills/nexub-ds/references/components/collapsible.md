# Collapsible

Toggle visibility of content with smooth animation.

- Package: `@nexub/react` · Category: Disclosure · Status: stable
- Import: `import { Collapsible } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/collapsible

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Collapsible.Root open` | `boolean` |  | Controlled open state. |
| `Collapsible.Root defaultOpen` | `boolean` | `false` | Whether the collapsible is open by default (uncontrolled). |
| `Collapsible.Root onOpenChange` | `(open: boolean) => void` |  | Callback fired when the open state changes. |
| `Collapsible.Root disabled` | `boolean` | `false` | Prevents the user from toggling the collapsible. |
| `Collapsible.Trigger asChild` | `boolean` | `false` | Merges props onto the immediate child element (Radix Slot). |
| `Collapsible.Content forceMount` | `boolean` | `false` | Keeps the content mounted in the DOM even when closed. |
| `variant` | `'unstyled' \| 'default'` | `'unstyled'` | 11.5 (Collapsible.Trigger): `default` is a styled full-width row with a chevron that turns when open. |

## Example: Default

```tsx
import * as React from 'react';
import { Collapsible, Button } from '@nexub/react';

export default function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <Collapsible.Root open={open} onOpenChange={setOpen}>
      <Collapsible.Trigger asChild>
        <Button variant="outlined">{open ? 'Hide details' : 'Show details'}</Button>
      </Collapsible.Trigger>
      <Collapsible.Content>
        <div className="pt-3 text-on-surface-variant text-body-sm">
          Hidden content revealed on toggle. This section can hold any content.
        </div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
```

More examples (Controlled): https://nexub-ds-docs.pages.dev/components/collapsible
