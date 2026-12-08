# Autocomplete

Type-to-search input with matching options dropdown.

- Package: `@nexub/react` · Category: Form Controls · Status: stable
- Import: `import { Autocomplete } from '@nexub/react';`
- Docs: https://nexub-ds-docs.pages.dev/components/autocomplete

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` (required) | `{ value: string; label: string }[]` |  | Array of options available for selection. |
| `value` | `string` |  | The controlled selected value. |
| `onValueChange` | `(value: string) => void` |  | Callback fired when the selected value changes. |
| `placeholder` | `string` |  | Placeholder text shown in the input when empty. |
| `emptyText` | `string` |  | Text shown when no options match the current search query. |
| `loading` | `boolean` |  | Skeleton rows while options are being fetched (5.2); "Loading" is announced. |
| `inputValue` | `string` |  | Controlled input text (5.1). |
| `onInputChange` | `(text: string) => void` |  | Called as the user types, so you can fetch options (5.1). When set, options are shown as given, without built-in filtering. |
| `onCreate` | `(text: string) => void` |  | Adds a "Create “text”" option when the text matches no option (5.2). |
| `aria-label` | `string` |  | Accessible name of the field when it has no visible label. |
| `label` | `ReactNode` |  | 11.2: a visible label above the field. |
| `clearOnSelect` | `boolean` |  | 11.2: "add" mode: the text empties after a pick. |
| `onClear` | `() => void` |  | 11.2: called from the clear button or when the text is deleted; shows the clear button. |
| `options[].description / disabled` | `string / boolean` |  | 11.2: a second line (also searched), and options that can't be picked. |

## Example: Default

```tsx
import { Autocomplete } from '@nexub/react';

export default function Example() {
  return (
    <div className="w-65">
      <Autocomplete
        options={[
          { value: 'react', label: 'React' },
          { value: 'vue', label: 'Vue' },
          { value: 'angular', label: 'Angular' },
          { value: 'svelte', label: 'Svelte' },
        ]}
        placeholder="Search framework…"
      />
    </div>
  );
}
```

More examples (With loading state, Custom empty text, Fetch as you type, Add mode with a label): https://nexub-ds-docs.pages.dev/components/autocomplete
