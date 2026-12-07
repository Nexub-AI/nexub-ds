# Split Button

A primary action with related secondary actions behind a chevron, as one connected control.

- Package: `@nexub/react` · Category: Actions · Status: stable
- Import: `import { SplitButton } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/split-button

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `menuLabel` (required) | `string` |  | Accessible name of the menu toggle, e.g. "More save options". |
| `menu` (required) | `ReactNode` |  | `DropdownMenu.Item`s for the secondary actions. |
| `align` | `'start' \| 'end'` | `'end'` | Menu alignment against the toggle. |
| `variant / size / tone` | `Button props` |  | Applied to both halves. |

## Example: Default

```tsx
import { SplitButton, DropdownMenu } from '@nexub/react';

export default function Example() {
  return (
    <SplitButton
      menuLabel="More save options"
      menu={
        <>
          <DropdownMenu.Item>Save as draft</DropdownMenu.Item>
          <DropdownMenu.Item>Save a copy</DropdownMenu.Item>
        </>
      }
    >
      Save
    </SplitButton>
  );
}
```

More examples (Outlined): https://nexub-ds-docs.pages.dev/components/split-button

Related: [button](button.md), [button-group](button-group.md), [dropdown-menu](dropdown-menu.md)
